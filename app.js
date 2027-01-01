/* GymLog — Offline-first Workout Companion & Logger */
(function () {
  'use strict';

  const STORAGE_KEY = 'revolog_hc_v1';
  const DATA = window.REVO_DATA;

  const DEFAULT_STATE = () => ({
    view: 'train',
    equipment: DATA.equipment.map((e) => ({ ...e, note: e.defaultNote || '' })),
    exercises: DATA.exercises.map((ex) => ({ ...ex })),
    templates: DATA.sampleWorkouts.map((t) => ({ ...t })),
    activeWorkout: null, // { id, name, startedAt, exercises: [{ exId, sets: [{ w, r, done, warmup }] }] }
    history: [], // [{ id, name, date, durationMin, exercises: [{ exId, name, sets }] }]
    gen: { split: 'shoulders', goal: 'hypertrophy', duration: 45, busy: false, finisher: false },
  });

  let state = loadState();
  let lastGenerated = null;
  let selectedTemplateIdx = 0;
  let selectedTemplateExIdx = 0;
  let selectedGenExIdx = 0;
  let gymZoneFilter = 'all';
  let gymSearch = '';
  let restTimer = { remaining: 0, total: 90, running: false, interval: null };

  // ---------- Persistence ----------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE();
      const parsed = JSON.parse(raw);
      const base = DEFAULT_STATE();
      // Always refresh exercise anatomy & cues from bundled data.js (preserving IDs & user history)
      const exercises = base.exercises.map((fresh) => ({ ...fresh }));
      // Always refresh bundled templates if user only had the old PPL defaults
      const isOldPpl = Array.isArray(parsed.templates) && parsed.templates.length === 3 &&
        parsed.templates.every((t) => ['tpl-push-hc', 'tpl-pull-hc', 'tpl-legs-hc'].includes(t.id));
      const templates = (!Array.isArray(parsed.templates) || !parsed.templates.length || isOldPpl)
        ? base.templates
        : parsed.templates;
      // If a user previously saved a custom machine that now has a built-in 3D render, delete its base64 image
      const upgradedIds = new Set(['custom_1798795451840', 'custom_1798794696806', 'custom_1798713716143']);
      const equipment = (Array.isArray(parsed.equipment) && parsed.equipment.length ? parsed.equipment : base.equipment)
        .map((eq) => {
          if (upgradedIds.has(eq.id) && eq.image) {
            const copy = { ...eq };
            delete copy.image;
            return copy;
          }
          return eq;
        });
      return {
        ...base,
        ...parsed,
        gen: { ...base.gen, ...(parsed.gen || {}) },
        equipment,
        exercises,
        templates,
        history: Array.isArray(parsed.history) ? parsed.history : [],
      };
    } catch (e) {
      return DEFAULT_STATE();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      toast('Storage full — export a backup JSON');
    }
  }

  // ---------- Lookups & Helpers ----------
  const getZone = (id) => DATA.zones.find((z) => z.id === id) || DATA.zones[0];
  const getEquip = (id) => state.equipment.find((e) => e.id === id);
  const getEx = (id) => state.exercises.find((ex) => ex.id === id);

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  function fmtDate(iso) {
    try {
      return new Date(iso).toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short' });
    } catch { return iso; }
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function zoneBadge(zoneId) {
    const z = getZone(zoneId);
    return `<span class="zone-badge"><span class="zone-dot" style="background:${z.color}"></span>${esc(z.short)}</span>`;
  }

  function getLastPerformance(exId) {
    for (const w of state.history) {
      const found = (w.exercises || []).find((e) => e.exId === exId);
      if (found && found.sets && found.sets.length) {
        return found.sets.filter((s) => !s.warmup);
      }
    }
    return null;
  }

  function getBestSet(exId) {
    let best = null;
    for (const w of state.history) {
      const found = (w.exercises || []).find((e) => e.exId === exId);
      if (!found) continue;
      for (const s of found.sets || []) {
        if (s.warmup) continue;
        const wNum = Number(s.w) || 0;
        const rNum = Number(s.r) || 0;
        if (wNum <= 0 && rNum <= 0) continue;
        const score = wNum * (1 + rNum / 30); // Epley est 1RM
        if (!best || score > best.score) best = { w: wNum, r: rNum, score, date: w.date };
      }
    }
    return best;
  }

  function getOverloadHint(exId) {
    const last = getLastPerformance(exId);
    if (!last || !last.length) return null;
    const eq = getEquip((getEx(exId) || {}).equip);
    const step = (eq && eq.step) ? eq.step : 2.5;
    const top = last.reduce((a, b) => ((Number(b.w) || 0) >= (Number(a.w) || 0) ? b : a), last[0]);
    const w = Number(top.w) || 0;
    const r = Number(top.r) || 0;
    if (w > 0 && r >= 10) return `Last top set: ${w} kg × ${r} — try ${w + step} kg today.`;
    if (w > 0 && r > 0) return `Last top set: ${w} kg × ${r} — aim for ${r + 1} reps at ${w} kg.`;
    return null;
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  // ---------- Rest Timer ----------
  function startRest(seconds) {
    const sec = Math.max(15, Number(seconds) || 90);
    restTimer.remaining = sec;
    restTimer.total = sec;
    restTimer.running = true;
    clearInterval(restTimer.interval);
    restTimer.interval = setInterval(() => {
      if (!restTimer.running) return;
      restTimer.remaining -= 1;
      if (restTimer.remaining <= 0) {
        restTimer.remaining = 0;
        restTimer.running = false;
        clearInterval(restTimer.interval);
        updateRestUI();
        toast('Rest done — next set!');
        try { navigator.vibrate && navigator.vibrate([120, 80, 120]); } catch {}
        return;
      }
      updateRestUI();
    }, 1000);
    updateRestUI();
  }

  function updateRestUI() {
    const bar = document.getElementById('rest-bar');
    if (restTimer.remaining <= 0 && !restTimer.running) {
      bar.classList.add('hidden');
      return;
    }
    bar.classList.remove('hidden');
    document.getElementById('rest-time').textContent = fmtTime(restTimer.remaining);
    document.getElementById('rest-toggle').textContent = restTimer.running ? 'Pause' : 'Resume';
  }

  // ---------- Modal ----------
  function openModal(html) {
    const backdrop = document.getElementById('modal-backdrop');
    const content = document.getElementById('modal-content');
    content.innerHTML = html;
    backdrop.classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('modal-backdrop').classList.add('hidden');
  }

  // ---------- Workout Generation ----------
  function generateWorkout(opts) {
    const split = DATA.splits[opts.split] || DATA.splits.shoulders || Object.values(DATA.splits)[0];
    const goal = DATA.goals[opts.goal] || DATA.goals.hypertrophy;
    const maxEx = opts.duration <= 30 ? 4 : opts.duration <= 45 ? 5 : 6;
    const targetMuscles = split.muscles.slice(0, maxEx);

    const available = state.exercises.filter((ex) => {
      const eq = getEquip(ex.equip);
      if (eq && eq.verified === false) return false;
      if (opts.busy && !ex.busyOk) return false;
      return true;
    });

    const chosen = [];
    const usedIds = new Set();

    targetMuscles.forEach((muscle, idx) => {
      let pool = available.filter((e) => e.muscle === muscle && !usedIds.has(e.id));
      if (!pool.length) {
        pool = state.exercises.filter((e) => e.muscle === muscle && !usedIds.has(e.id));
      }
      if (!pool.length) return;
      // Prefer compound earlier in session
      const wantCompound = idx < 2;
      const preferred = pool.filter((e) => e.compound === wantCompound);
      const pickPool = preferred.length ? preferred : pool;
      const pick = pickPool[Math.floor(Math.random() * pickPool.length)];
      usedIds.add(pick.id);
      chosen.push(pick);
    });

    // Sort by gym zone so you flow cleanly across the floor
    const zoneOrder = DATA.zones.map((z) => z.id);
    chosen.sort((a, b) => {
      const za = zoneOrder.indexOf((getEquip(a.equip) || {}).zone);
      const zb = zoneOrder.indexOf((getEquip(b.equip) || {}).zone);
      return za - zb;
    });

    if (opts.finisher) {
      const finishers = available.filter((e) => e.pattern === 'finisher');
      if (finishers.length) chosen.push(finishers[Math.floor(Math.random() * finishers.length)]);
    }

    return {
      name: `${split.label} · ${goal.label}${opts.busy ? ' (Busy)' : ''}`,
      split: opts.split,
      goal: opts.goal,
      setsPerEx: goal.sets,
      exercises: chosen.map((ex) => ({
        exId: ex.id,
        targetReps: ex.pattern === 'finisher' ? ex.reps : goal.repRange,
        rest: ex.rest || goal.rest,
      })),
    };
  }

  function startWorkoutFromPlan(name, exItems, defaultSets = 3) {
    state.activeWorkout = {
      id: 'w_' + Date.now(),
      name,
      startedAt: new Date().toISOString(),
      exercises: exItems.map((item) => {
        const exId = typeof item === 'string' ? item : item.exId;
        const ex = getEx(exId);
        const last = getLastPerformance(exId);
        const count = (typeof item === 'object' && item.sets) ? item.sets : defaultSets;
        const sets = [];
        for (let i = 0; i < count; i++) {
          const prev = last && last[i] ? last[i] : (last && last[0] ? last[0] : null);
          sets.push({ w: prev ? prev.w : '', r: prev ? prev.r : '', done: false, warmup: false });
        }
        return {
          exId,
          rest: (typeof item === 'object' && item.rest) ? item.rest : ((ex && ex.rest) || 90),
          sets,
        };
      }),
    };
    state.view = 'train';
    saveState();
    render();
    toast(`Started: ${name}`);
  }

  // ---------- Render Navigation ----------
  function setView(view) {
    state.view = view;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function render() {
    const titles = { train: 'Train', generate: 'Generate Workout', gym: 'My Gym', history: 'History & Backup' };
    document.getElementById('topbar-title').textContent = titles[state.view] || 'GymLog';
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === state.view);
    });

    const root = document.getElementById('view-root');
    if (state.view === 'train') renderTrain(root);
    else if (state.view === 'generate') renderGenerate(root);
    else if (state.view === 'gym') renderGym(root);
    else if (state.view === 'history') renderHistory(root);
  }

  // ---------- View: Train ----------
  function getWireframeSvg(splitKey) {
    if (splitKey === 'pull') {
      // Lat Pulldown / Cable Tower wireframe
      return `
        <svg class="lo-wireframe-svg" viewBox="0 0 260 220" fill="none" stroke="rgba(227,226,224,0.86)" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round">
          <path d="M74 202h112M86 202V32M174 202V32M72 32h116M86 46h88" />
          <path d="M114 32v28h32V32" stroke="rgba(232,141,20,0.8)" />
          <line x1="130" y1="60" x2="130" y2="96" stroke-dasharray="3 3" />
          <path d="M84 96h92M84 96l-10 10M176 96l10 10" stroke="#E53928" stroke-width="2" />
          <rect x="116" y="74" width="28" height="106" stroke="rgba(227,226,224,0.45)" />
          <path d="M116 90h28M116 102h28M116 114h28M116 126h28M116 138h28M116 150h28M116 162h28" stroke="rgba(227,226,224,0.35)" />
          <rect x="92" y="160" width="76" height="8" />
          <path d="M108 168v34M152 168v34" />
          <circle cx="130" cy="60" r="6" fill="#1E1E1E" stroke="#E88D14" stroke-width="1.5" />
          <circle cx="130" cy="96" r="4" fill="#E53928" />
          <path d="M58 188h14M188 188h14" stroke="rgba(227,226,224,0.35)" stroke-dasharray="2 3" />
        </svg>`;
    }
    if (splitKey === 'legs') {
      // Squat Power Rack wireframe
      return `
        <svg class="lo-wireframe-svg" viewBox="0 0 260 220" fill="none" stroke="rgba(227,226,224,0.86)" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round">
          <path d="M62 204h136M76 204V28M184 204V28M94 204V46M166 204V46" />
          <path d="M76 28h108M76 46h108M76 152h18M166 152h18" />
          <path d="M76 132h108" stroke="rgba(232,141,20,0.65)" stroke-dasharray="4 3" />
          <line x1="36" y1="88" x2="224" y2="88" stroke="#E53928" stroke-width="2.4" />
          <rect x="44" y="60" width="12" height="56" rx="2" fill="#1E1E1E" stroke="#E3E2E0" />
          <rect x="59" y="66" width="8" height="44" rx="1.5" fill="#1E1E1E" stroke="rgba(227,226,224,0.75)" />
          <rect x="204" y="60" width="12" height="56" rx="2" fill="#1E1E1E" stroke="#E3E2E0" />
          <rect x="193" y="66" width="8" height="44" rx="1.5" fill="#1E1E1E" stroke="rgba(227,226,224,0.75)" />
          <circle cx="130" cy="88" r="5" fill="#E88D14" stroke="#1E1E1E" />
          <path d="M88 188h84" stroke="rgba(227,226,224,0.3)" stroke-dasharray="2 3" />
          <circle cx="76" cy="28" r="3" fill="#E88D14" />
          <circle cx="184" cy="28" r="3" fill="#E88D14" />
        </svg>`;
    }
    // Default Push: Incline Press / Barbell Rig wireframe
    return `
      <svg class="lo-wireframe-svg" viewBox="0 0 260 220" fill="none" stroke="rgba(227,226,224,0.86)" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round">
        <path d="M84 198h92M102 198v-54l46-48M158 198v-38" />
        <path d="M96 144l52-54 14 13-52 54z" fill="rgba(227,226,224,0.06)" />
        <path d="M76 156h42l-6 14H70z" fill="rgba(227,226,224,0.06)" />
        <path d="M64 198V62M196 198V62M64 62h132" stroke="rgba(227,226,224,0.32)" stroke-dasharray="3 3" />
        <line x1="34" y1="78" x2="226" y2="78" stroke="#E53928" stroke-width="2.4" />
        <rect x="44" y="50" width="12" height="56" rx="2" fill="#1E1E1E" stroke="#E3E2E0" />
        <rect x="59" y="56" width="8" height="44" rx="1.5" fill="#1E1E1E" stroke="rgba(227,226,224,0.75)" />
        <rect x="204" y="50" width="12" height="56" rx="2" fill="#1E1E1E" stroke="#E3E2E0" />
        <rect x="193" y="56" width="8" height="44" rx="1.5" fill="#1E1E1E" stroke="rgba(227,226,224,0.75)" />
        <circle cx="130" cy="78" r="5" fill="#E88D14" stroke="#1E1E1E" />
        <path d="M130 78v24" stroke="rgba(232,141,20,0.7)" stroke-dasharray="3 3" />
        <circle cx="130" cy="108" r="14" stroke="rgba(232,141,20,0.35)" />
      </svg>`;
  }

  function renderTrain(root) {
    if (!state.activeWorkout) {
      const templates = state.templates.slice(0, 3);
      if (selectedTemplateIdx >= templates.length) selectedTemplateIdx = 0;
      const activeTpl = templates[selectedTemplateIdx] || templates[0];
      const activeMachines = state.equipment.filter((e) => e.verified !== false).length;
      const activeZones = new Set(state.equipment.filter((e) => e.verified !== false).map((e) => e.zone)).size;
      const tplExercises = activeTpl
        ? activeTpl.exercises.map((id, i) => ({ num: String(i + 1).padStart(2, '0'), ex: getEx(id) })).filter((x) => x.ex)
        : [];
      const firstZone = tplExercises[0] ? getZone((getEquip(tplExercises[0].ex.equip) || {}).zone) : DATA.zones[0];

      const tabIcons = [
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m14.4 14.4 5.2-5.2"/><path d="M5 19l4-4"/><path d="M12 12 8 8"/><path d="m4 4 16 16"/></svg>',
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><path d="m5 12 5-2 2 5 5 2"/><path d="m9 21 2-6"/></svg>',
      ];

      const recent = state.history.slice(0, 2);
      if (selectedTemplateExIdx >= tplExercises.length) selectedTemplateExIdx = 0;
      const focusedItem = tplExercises[selectedTemplateExIdx] || tplExercises[0];
      const focusedEq = focusedItem ? getEquip(focusedItem.ex.equip) : null;
      const focusedModel = focusedItem && window.Revo3D
        ? window.Revo3D.mapEquipToModel(focusedItem.ex.equip, focusedItem.ex.id)
        : 'rack';
      const focusedMuscleHtml = focusedItem && window.RevoMuscles
        ? window.RevoMuscles.renderDiagram(focusedItem.ex)
        : '';
      const focusedGuideHtml = focusedItem && window.RevoGuides
        ? window.RevoGuides.renderGuide(focusedItem.ex)
        : '';

      root.innerHTML = `
        <!-- Light Origins Blueprint Hero -->
        <section class="lo-hero" data-scroll-hero>
          <svg class="lo-hero-wires" viewBox="0 0 1100 320" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path d="M590 190 C 690 220, 740 165, 840 130" stroke="#727376" stroke-width="1" stroke-dasharray="4 5"/>
            <path d="M610 100 C 690 60, 760 72, 835 90" stroke="#727376" stroke-width="1" stroke-dasharray="2 5"/>
          </svg>

          <div class="lo-hero-left">
            <span class="lo-arrow-badge" aria-hidden="true">→</span>
            <p class="lo-hero-copy">
              Zone-grouped workouts built around racks, plate-loaded machines, cables, and functional turf.
            </p>
            <div class="row" style="justify-content:inherit;">
              <button class="lo-cta-pill" data-go="generate">
                <span>Generate Workout</span>
                <span class="lo-cta-circle" aria-hidden="true">+</span>
              </button>
              <button class="btn ghost sm" id="btn-blank-workout" style="min-height:42px;border-radius:999px;padding:0 16px;">+ Blank Workout</button>
            </div>
          </div>

          <div class="lo-reticle-wrap" aria-hidden="true">
            <svg class="lo-reticle-svg" viewBox="0 0 220 220" fill="none">
              <path d="M36 62V36h26M184 62V36h-26M36 158v26h26M184 158v26h-26" stroke="#B8B7B5" stroke-width="1.5"/>
              <circle cx="110" cy="110" r="64" stroke="#B8B7B5" stroke-width="1" stroke-dasharray="3 4"/>
              <g class="lo-c-ring" id="lo-c-ring">
                <path d="M110 46 A64 64 0 1 1 56 144" stroke="#E53928" stroke-width="12" stroke-linecap="butt"/>
              </g>
              <g class="lo-barbell-core" id="lo-barbell-core">
                <line x1="68" y1="110" x2="152" y2="110" stroke="#1E1E1E" stroke-width="4"/>
                <rect x="76" y="92" width="8" height="36" rx="2" fill="#1E1E1E"/>
                <rect x="136" y="92" width="8" height="36" rx="2" fill="#1E1E1E"/>
                <rect x="68" y="98" width="5" height="24" rx="1.5" fill="#1E1E1E"/>
                <rect x="147" y="98" width="5" height="24" rx="1.5" fill="#1E1E1E"/>
                <circle cx="110" cy="110" r="6" fill="#E88D14" stroke="#1E1E1E" stroke-width="2"/>
              </g>
            </svg>
          </div>

          <div class="lo-hero-right">
            <div class="lo-telemetry-card">
              <div class="lo-tele-head">
                <span class="lo-tele-title">Gym Overview</span>
                <span class="lo-tele-idx">01 / 04</span>
              </div>
              <div class="lo-tele-grid">
                <div class="lo-tele-box">
                  <div class="lo-tele-num">${activeMachines}</div>
                  <div class="lo-tele-lbl">Machines</div>
                </div>
                <div class="lo-tele-box">
                  <div class="lo-tele-num">${state.history.length}</div>
                  <div class="lo-tele-lbl">Logged</div>
                </div>
              </div>
            </div>
            <div class="lo-tele-foot">Zone-grouped sessions · saved locally &amp; cloud-ready.</div>
          </div>
        </section>

        <!-- Giant Stone Plate Banner + Vermilion Shutter Blocks -->
        <div class="lo-plate-banner" id="lo-plate-banner">
          <span class="lo-shutter left" id="lo-shutter-l" aria-hidden="true"></span>
          <span class="lo-plate-text" id="lo-plate-text">Workout Companion</span>
          <span class="lo-shutter right" id="lo-shutter-r" aria-hidden="true"></span>
        </div>

        <!-- Obsidian Zones Manifesto (Kinetic Shutter Reveal) -->
        <section class="obsidian-module reg-marks lo-observe">
          <div class="lo-amber-bar">
            <span>Gym Floor · Metric KG</span>
            <span>${activeZones} zones active</span>
          </div>
          <div class="lo-zone-words">
            <div class="lo-zone-line" data-drift="-1">
              <span class="word"><span class="word-inner">Racks</span><span class="shutter-mask"></span></span>
              <span class="lo-coord">01 · Power Zone</span>
            </div>
            <div class="lo-zone-line" data-drift="1" style="padding-left:6%;">
              <span class="word"><span class="word-inner accent-red">Plates</span><span class="shutter-mask"></span></span>
              <span class="lo-coord">02 · Heavy Load</span>
            </div>
            <div class="lo-zone-line" data-drift="-0.7" style="padding-left:14%;">
              <span class="word"><span class="word-inner">Cables</span><span class="shutter-mask"></span></span>
              <span class="lo-coord">03 · Constant Tension</span>
            </div>
            <div class="lo-zone-line" data-drift="0.6" style="padding-left:2%;">
              <span class="word"><span class="word-inner">Turf</span><span class="shutter-mask"></span></span>
              <span class="lo-coord">04 · Functional Turf</span>
            </div>
          </div>
          <div class="lo-manifesto-foot">
            <svg width="42" height="34" viewBox="0 0 42 34" fill="none" aria-hidden="true" style="flex-shrink:0;opacity:0.45;">
              <path d="M4 28 C12 28, 10 8, 22 8 C34 8, 26 24, 38 14" stroke="#6C6D70" stroke-width="5" stroke-linecap="round"/>
            </svg>
            <div>
              Equipment ordered by <button class="lo-link-amber" data-go="gym">floor zone</button> — swap busy stations or log pin notes without leaving the set.
            </div>
          </div>
        </section>

        <!-- Big Editorial Statement with Floating Capsules -->
        <section class="lo-big-statement lo-reveal lo-observe">
          <div class="lo-capsules" aria-hidden="true">
            <span class="lo-capsule left" id="lo-cap-l"></span>
            <span class="lo-capsule right" id="lo-cap-r"></span>
          </div>
          <h2>Built For<br/>Every Muscle<br/>Every Session</h2>
        </section>

        <!-- Session Templates Showcase with Wireframe Blueprint -->
        ${activeTpl ? `
          <section class="lo-showcase lo-reveal lo-observe">
            <div class="lo-showcase-body">
              <div class="lo-showcase-top">
                <span class="mono" style="color:var(--obsidian-muted);font-size:13px;">↓</span>
                <div class="lo-showcase-index lo-mini-preview">
                  <div class="amber">${String(selectedTemplateIdx + 1).padStart(2, '0')} OF ${String(templates.length).padStart(2, '0')}</div>
                  <div style="color:var(--obsidian-muted);">${esc(firstZone ? firstZone.short : 'FLOOR')} · ${tplExercises.length} EX</div>
                </div>
              </div>

              <div class="lo-split-stage">
                <div class="lo-split-left">
                  <canvas class="lo-3d-canvas" id="tpl-3d-canvas" aria-label="3D gym machine wireframe"></canvas>
                  <div class="lo-3d-hud">
                    <span class="lo-3d-dot"></span>
                    <span id="tpl-3d-label">${esc(focusedEq ? focusedEq.name : '3D Machine')}</span>
                    <span>· Drag to orbit</span>
                  </div>
                </div>
                <div class="lo-split-right" id="tpl-muscle-wrap">
                  ${focusedMuscleHtml}
                </div>
              </div>

              <div id="tpl-guide-wrap">${focusedGuideHtml}</div>

              <div class="lo-showcase-bottom">
                <div style="min-width:0;">
                  <h3 class="lo-showcase-title">${esc(activeTpl.name)}</h3>
                  <div class="lo-ex-pills">
                    ${tplExercises.map((item, i) => `<button type="button" class="lo-ex-pill ${i === selectedTemplateExIdx ? 'active' : ''}" data-tpl-ex="${i}">${item.num} · ${esc(item.ex.name)}</button>`).join('')}
                  </div>
                </div>
                <div style="display:flex;flex-direction:column;align-items:stretch;gap:8px;flex-shrink:0;">
                  <button class="lo-amber-btn" data-start-tpl="${esc(activeTpl.id)}">Start Session →</button>
                  <button class="lo-link-amber mono tiny" style="text-align:center;text-transform:uppercase;letter-spacing:0.05em;" data-go="generate">Or customize in generator →</button>
                </div>
              </div>
            </div>

            <div class="lo-showcase-tabs">
              ${templates.map((t, i) => `
                <button class="lo-showcase-tab ${i === selectedTemplateIdx ? 'active' : ''}" data-tpl-tab="${i}">
                  ${tabIcons[i % tabIcons.length]}
                  <span>${esc(t.name.replace(/^Revo\s+/i, ''))}</span>
                </button>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${recent.length ? `
          <div class="lo-section-head lo-reveal lo-observe" style="padding-top:4px;">
            <div class="lo-section-kicker">Telemetry Log</div>
            <h2 class="lo-section-title" style="font-size:clamp(22px,4vw,30px);">Recent Sessions</h2>
          </div>
          <div class="grid-2 lo-reveal lo-observe">
            ${recent.map((w) => `
              <div class="card">
                <div class="row-between">
                  <div>
                    <div style="font-weight:700;text-transform:uppercase;">${esc(w.name)}</div>
                    <div class="muted tiny mono" style="margin-top:3px;">${fmtDate(w.date)} · ${w.exercises.length} exercises</div>
                  </div>
                  <button class="btn ghost sm" data-go="history">View</button>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}
      `;

      root.querySelectorAll('[data-go]').forEach((b) => b.onclick = () => setView(b.dataset.go));
      root.querySelectorAll('[data-tpl-tab]').forEach((b) => b.onclick = () => {
        selectedTemplateIdx = Number(b.dataset.tplTab);
        selectedTemplateExIdx = 0;
        render();
      });
      const tplViewer = window.Revo3D ? window.Revo3D.mount('tpl-3d-canvas', focusedModel) : null;
      root.querySelectorAll('[data-tpl-ex]').forEach((b) => b.onclick = () => {
        const idx = Number(b.dataset.tplEx);
        selectedTemplateExIdx = idx;
        root.querySelectorAll('[data-tpl-ex]').forEach((btn, i) => btn.classList.toggle('active', i === idx));
        const item = tplExercises[idx];
        if (item && tplViewer && window.Revo3D) {
          tplViewer.setModel(window.Revo3D.mapEquipToModel(item.ex.equip, item.ex.id));
          const lbl = document.getElementById('tpl-3d-label');
          const eq = getEquip(item.ex.equip);
          if (lbl) lbl.textContent = eq ? eq.name : item.ex.name;
          const mWrap = document.getElementById('tpl-muscle-wrap');
          if (mWrap && window.RevoMuscles) mWrap.innerHTML = window.RevoMuscles.renderDiagram(item.ex);
          const gWrap = document.getElementById('tpl-guide-wrap');
          if (gWrap && window.RevoGuides) gWrap.innerHTML = window.RevoGuides.renderGuide(item.ex);
        }
      });
      root.querySelectorAll('[data-start-tpl]').forEach((b) => b.onclick = () => {
        const tpl = state.templates.find((t) => t.id === b.dataset.startTpl);
        if (tpl) startWorkoutFromPlan(tpl.name, tpl.exercises, 3);
      });
      const blankBtn = document.getElementById('btn-blank-workout');
      if (blankBtn) blankBtn.onclick = () => {
        startWorkoutFromPlan('Custom Workout', [], 3);
        openAddExerciseModal();
      };
      initScrollMotion();
      return;
    }

    // Active Workout Logger
    const aw = state.activeWorkout;
    const totalSets = aw.exercises.reduce((sum, e) => sum + e.sets.length, 0);
    const doneSets = aw.exercises.reduce((sum, e) => sum + e.sets.filter((s) => s.done).length, 0);

    const exCards = aw.exercises.map((item, exIdx) => {
      const ex = getEx(item.exId);
      if (!ex) return '';
      const eq = getEquip(ex.equip);
      const last = getLastPerformance(item.exId);
      const hint = getOverloadHint(item.exId);
      const noteText = (eq && eq.note) ? eq.note : '';

      const rows = item.sets.map((s, sIdx) => {
        const prev = last && last[sIdx] ? `${last[sIdx].w || 0}×${last[sIdx].r || 0}` : '—';
        return `
          <div class="set-row ${s.done ? 'done' : ''}">
            <button class="set-idx ${s.warmup ? 'warmup' : ''}" data-action="warmup" data-ex="${exIdx}" data-set="${sIdx}" title="Tap to toggle warm-up">${s.warmup ? 'W' : sIdx + 1}</button>
            <div class="prev-val">${esc(prev)}</div>
            <input class="num-input" type="number" inputmode="decimal" step="0.5" placeholder="kg" value="${esc(s.w)}" data-action="weight" data-ex="${exIdx}" data-set="${sIdx}" aria-label="Weight in kg" />
            <input class="num-input" type="number" inputmode="numeric" placeholder="reps" value="${esc(s.r)}" data-action="reps" data-ex="${exIdx}" data-set="${sIdx}" aria-label="Reps" />
            <button class="check-btn ${s.done ? 'checked' : ''}" data-action="done" data-ex="${exIdx}" data-set="${sIdx}" aria-label="Mark set complete">✓</button>
          </div>
        `;
      }).join('');

      return `
        <article class="ex-card">
          <div class="ex-title-row">
            <div>
              <h3 class="ex-name">${esc(ex.name)}</h3>
              <div class="ex-meta">
                ${eq ? zoneBadge(eq.zone) : ''}
                <span>${esc(eq ? eq.name : ex.equip)}</span>
                <span>· Target ${esc(ex.reps)}</span>
              </div>
            </div>
            <div class="row" style="flex-shrink:0;">
              <button class="btn ghost sm" data-action="guide" data-ex="${exIdx}" title="Exercise guide &amp; muscles">Guide</button>
              <button class="btn ghost sm" data-action="swap" data-ex="${exIdx}" title="Machine taken? Swap">⇄ Swap</button>
              <button class="btn ghost sm" data-action="remove-ex" data-ex="${exIdx}" title="Remove exercise">✕</button>
            </div>
          </div>
          ${hint ? `<div class="overload-hint">📈 ${esc(hint)}</div>` : ''}
          ${noteText ? `<div class="note-box">📝 ${esc(noteText)}</div>` : ''}
          <div class="sets-table">
            <div class="set-head">
              <span>Set</span><span>Last</span><span style="text-align:center;">KG</span><span style="text-align:center;">Reps</span><span style="text-align:center;">Done</span>
            </div>
            ${rows}
          </div>
          <div class="row-between" style="margin-top:4px;">
            <div class="row">
              <button class="btn ghost sm" data-action="add-set" data-ex="${exIdx}">+ Set</button>
              <button class="btn ghost sm" data-action="del-set" data-ex="${exIdx}">− Set</button>
            </div>
            <button class="btn ghost sm" data-action="rest" data-sec="${item.rest || 90}">⏱ ${item.rest || 90}s</button>
          </div>
        </article>
      `;
    }).join('');

    root.innerHTML = `
      <div class="card">
        <div class="row-between">
          <div style="flex:1;min-width:180px;">
            <input class="input" id="aw-name-input" value="${esc(aw.name)}" aria-label="Workout name" style="font-weight:700;font-size:17px;padding:4px 8px;min-height:36px;background:transparent;border-color:transparent;letter-spacing:-0.02em;" />
            <div class="muted tiny mono" style="margin-top:3px;padding-left:8px;">${doneSets} / ${totalSets} sets completed · Started ${new Date(aw.startedAt).toLocaleTimeString('en-AU', { hour: '2-digit', minute: '2-digit' })}</div>
          </div>
          <div class="row">
            <button class="btn danger sm" id="btn-discard">Discard</button>
            <button class="btn primary sm" id="btn-finish">Finish ✓</button>
          </div>
        </div>
      </div>

      ${exCards}

      <div class="row">
        <button class="btn block" id="btn-add-ex">+ Add Exercise</button>
      </div>
    `;

    // Wire inputs
    root.querySelectorAll('[data-action="weight"]').forEach((inp) => {
      inp.oninput = () => {
        aw.exercises[inp.dataset.ex].sets[inp.dataset.set].w = inp.value;
        saveState();
      };
    });
    root.querySelectorAll('[data-action="reps"]').forEach((inp) => {
      inp.oninput = () => {
        aw.exercises[inp.dataset.ex].sets[inp.dataset.set].r = inp.value;
        saveState();
      };
    });
    root.querySelectorAll('[data-action="done"]').forEach((btn) => {
      btn.onclick = () => {
        const s = aw.exercises[btn.dataset.ex].sets[btn.dataset.set];
        s.done = !s.done;
        saveState();
        if (s.done) startRest(aw.exercises[btn.dataset.ex].rest || 90);
        render();
      };
    });
    root.querySelectorAll('[data-action="warmup"]').forEach((btn) => {
      btn.onclick = () => {
        const s = aw.exercises[btn.dataset.ex].sets[btn.dataset.set];
        s.warmup = !s.warmup;
        saveState();
        render();
      };
    });
    root.querySelectorAll('[data-action="add-set"]').forEach((btn) => {
      btn.onclick = () => {
        const exItem = aw.exercises[btn.dataset.ex];
        const prev = exItem.sets[exItem.sets.length - 1];
        exItem.sets.push({ w: prev ? prev.w : '', r: prev ? prev.r : '', done: false, warmup: false });
        saveState();
        render();
      };
    });
    root.querySelectorAll('[data-action="del-set"]').forEach((btn) => {
      btn.onclick = () => {
        const exItem = aw.exercises[btn.dataset.ex];
        if (exItem.sets.length > 1) {
          exItem.sets.pop();
          saveState();
          render();
        }
      };
    });
    root.querySelectorAll('[data-action="rest"]').forEach((btn) => {
      btn.onclick = () => startRest(Number(btn.dataset.sec));
    });
    root.querySelectorAll('[data-action="guide"]').forEach((btn) => {
      btn.onclick = () => openGuideModal(aw.exercises[Number(btn.dataset.ex)].exId);
    });
    root.querySelectorAll('[data-action="swap"]').forEach((btn) => {
      btn.onclick = () => openSwapModal(Number(btn.dataset.ex));
    });
    root.querySelectorAll('[data-action="remove-ex"]').forEach((btn) => {
      btn.onclick = () => {
        aw.exercises.splice(Number(btn.dataset.ex), 1);
        saveState();
        render();
      };
    });

    document.getElementById('aw-name-input').oninput = (e) => {
      aw.name = e.target.value;
      saveState();
    };
    document.getElementById('btn-add-ex').onclick = openAddExerciseModal;
    document.getElementById('btn-discard').onclick = () => {
      if (confirm('Discard this active workout?')) {
        state.activeWorkout = null;
        saveState();
        render();
      }
    };
    document.getElementById('btn-finish').onclick = finishWorkout;
  }

  const BODY_PART_OPTIONS = [
    { id: 'chest', label: 'Chest' },
    { id: 'shoulders', label: 'Shoulders' },
    { id: 'back', label: 'Back' },
    { id: 'biceps', label: 'Biceps' },
    { id: 'triceps', label: 'Triceps' },
    { id: 'quads', label: 'Quads' },
    { id: 'hamstrings', label: 'Hamstrings' },
    { id: 'glutes', label: 'Glutes' },
    { id: 'calves', label: 'Calves' },
    { id: 'core', label: 'Core' },
    { id: 'conditioning', label: 'Cardio' },
  ];

  function bodyPartLabel(id) {
    const found = BODY_PART_OPTIONS.find((b) => b.id === id);
    return found ? found.label : (id ? String(id) : '');
  }

  function openLogPastWorkoutModal(existing = null) {
    const isEdit = Boolean(existing);
    const today = new Date().toISOString().slice(0, 10);
    const draft = isEdit
      ? {
        id: existing.id,
        name: existing.name || 'Custom Workout',
        date: existing.date ? String(existing.date).slice(0, 10) : today,
        durationMin: existing.durationMin || 45,
        exercises: (existing.exercises || []).map((item) => {
          const ex = getEx(item.exId);
          return {
            exId: item.exId,
            name: item.name || (ex ? ex.name : item.exId),
            bodyPart: item.bodyPart || (ex ? ex.muscle : 'chest'),
            sets: (item.sets || []).map((s) => ({ w: s.w ?? '', r: s.r ?? '', done: true, warmup: Boolean(s.warmup) })),
          };
        }),
      }
      : { id: null, name: 'Custom Workout', date: today, durationMin: 45, exercises: [] };

    const draw = () => {
      const exListHtml = draft.exercises.map((item, idx) => {
        const exOpts = state.exercises.map((e) =>
          `<option value="${esc(e.id)}" ${item.exId === e.id ? 'selected' : ''}>${esc(e.name)}</option>`
        ).join('');
        const tagOpts = BODY_PART_OPTIONS.map((bp) =>
          `<option value="${bp.id}" ${item.bodyPart === bp.id ? 'selected' : ''}>${bp.label}</option>`
        ).join('');
        return `
          <div class="obsidian-module" style="padding:10px 12px;margin-bottom:8px;">
            <div class="row-between" style="margin-bottom:8px;gap:6px;flex-wrap:nowrap;">
              <select class="select" data-lp-ex="${idx}" aria-label="Machine or exercise" style="min-height:32px;padding:4px 8px;font-size:12px;font-weight:700;background:#141415;color:var(--obsidian-ink);border-color:var(--obsidian-line);flex:1;min-width:0;">${exOpts}</select>
              <select class="select mono" data-lp-bp="${idx}" aria-label="Body part tag" style="min-height:32px;padding:2px 6px;font-size:10px;width:auto;background:#141415;color:var(--amber);border-color:var(--obsidian-line);flex-shrink:0;">${tagOpts}</select>
              <button type="button" class="btn ghost sm" data-lp-del="${idx}" style="min-height:32px;padding:0 8px;flex-shrink:0;">✕</button>
            </div>
            ${item.sets.map((s, si) => `
              <div class="row" style="margin-bottom:6px;flex-wrap:nowrap;">
                <span class="mono tiny muted" style="width:24px;">#${si + 1}</span>
                <input class="num-input" type="number" inputmode="decimal" step="0.5" placeholder="kg" value="${esc(s.w)}" data-lp-w="${idx}:${si}" style="height:34px;font-size:13px;" />
                <span class="muted tiny">×</span>
                <input class="num-input" type="number" inputmode="numeric" placeholder="reps" value="${esc(s.r)}" data-lp-r="${idx}:${si}" style="height:34px;font-size:13px;" />
              </div>
            `).join('')}
            <div class="row" style="margin-top:4px;">
              <button type="button" class="btn ghost sm" data-lp-addset="${idx}" style="min-height:28px;font-size:10px;">+ Set</button>
              <button type="button" class="btn ghost sm" data-lp-delset="${idx}" style="min-height:28px;font-size:10px;">− Set</button>
            </div>
          </div>
        `;
      }).join('') || '<div class="muted tiny" style="padding:8px 0;">Pick an exercise below to add it to this workout.</div>';

      openModal(`
        <div class="row-between" style="margin-bottom:12px;">
          <h3 class="card-title">${isEdit ? 'Edit Workout' : 'Log Past Workout'}</h3>
          <button class="btn ghost sm" id="m-close">✕</button>
        </div>
        <div class="field" style="margin-bottom:10px;">
          <label>Session Name</label>
          <input class="input" id="lp-name" value="${esc(draft.name)}" placeholder="e.g. Push Day" />
        </div>
        <div class="grid-2" style="margin-bottom:12px;">
          <div class="field">
            <label>Date</label>
            <input class="input mono" id="lp-date" type="date" value="${esc(draft.date)}" />
          </div>
          <div class="field">
            <label>Duration (min)</label>
            <input class="input mono" id="lp-dur" type="number" min="1" value="${esc(draft.durationMin)}" />
          </div>
        </div>
        <div class="field" style="margin-bottom:12px;">
          <label>Add Exercise</label>
          <div class="row" style="flex-wrap:nowrap;">
            <select class="select" id="lp-ex-pick">
              ${state.exercises.map((e) => `<option value="${esc(e.id)}">${esc(e.name)} (${esc(bodyPartLabel(e.muscle))})</option>`).join('')}
            </select>
            <button type="button" class="btn primary sm" id="lp-add-ex" style="min-height:40px;white-space:nowrap;">+ Add</button>
          </div>
        </div>
        <div style="margin-bottom:12px;">${exListHtml}</div>
        <button type="button" class="lo-amber-btn" id="lp-save" style="width:100%;">${isEdit ? 'Save Changes →' : 'Save Workout to History →'}</button>
      `);

      document.getElementById('m-close').onclick = closeModal;
      document.getElementById('lp-name').oninput = (e) => { draft.name = e.target.value; };
      document.getElementById('lp-date').onchange = (e) => { draft.date = e.target.value; };
      document.getElementById('lp-dur').oninput = (e) => { draft.durationMin = Number(e.target.value) || 0; };
      document.getElementById('lp-add-ex').onclick = () => {
        const exId = document.getElementById('lp-ex-pick').value;
        const ex = getEx(exId);
        if (!exId) return;
        const last = getLastPerformance(exId);
        draft.exercises.push({
          exId,
          name: ex ? ex.name : exId,
          bodyPart: ex ? ex.muscle : 'chest',
          sets: [0, 1, 2].map((i) => ({ w: last && last[i] ? last[i].w : '', r: last && last[i] ? last[i].r : '', done: true, warmup: false })),
        });
        draw();
      };
      document.querySelectorAll('[data-lp-ex]').forEach((sel) => sel.onchange = () => {
        const idx = Number(sel.dataset.lpEx);
        const ex = getEx(sel.value);
        if (!ex) return;
        draft.exercises[idx].exId = ex.id;
        draft.exercises[idx].name = ex.name;
        draft.exercises[idx].bodyPart = ex.muscle;
        draw();
      });
      document.querySelectorAll('[data-lp-bp]').forEach((sel) => sel.onchange = () => {
        draft.exercises[Number(sel.dataset.lpBp)].bodyPart = sel.value;
      });
      document.querySelectorAll('[data-lp-del]').forEach((b) => b.onclick = () => {
        draft.exercises.splice(Number(b.dataset.lpDel), 1); draw();
      });
      document.querySelectorAll('[data-lp-addset]').forEach((b) => b.onclick = () => {
        const item = draft.exercises[Number(b.dataset.lpAddset)];
        const prev = item.sets[item.sets.length - 1];
        item.sets.push({ w: prev ? prev.w : '', r: prev ? prev.r : '', done: true, warmup: false });
        draw();
      });
      document.querySelectorAll('[data-lp-delset]').forEach((b) => b.onclick = () => {
        const item = draft.exercises[Number(b.dataset.lpDelset)];
        if (item.sets.length > 1) { item.sets.pop(); draw(); }
      });
      document.querySelectorAll('[data-lp-w]').forEach((inp) => inp.oninput = () => {
        const [ei, si] = inp.dataset.lpW.split(':').map(Number);
        draft.exercises[ei].sets[si].w = inp.value;
      });
      document.querySelectorAll('[data-lp-r]').forEach((inp) => inp.oninput = () => {
        const [ei, si] = inp.dataset.lpR.split(':').map(Number);
        draft.exercises[ei].sets[si].r = inp.value;
      });
      document.getElementById('lp-save').onclick = () => {
        const exercises = draft.exercises.map((item) => {
          const ex = getEx(item.exId);
          const sets = item.sets.filter((s) => s.w !== '' || s.r !== '').map((s) => ({ ...s, done: true }));
          return sets.length ? {
            exId: item.exId,
            name: item.name || (ex ? ex.name : item.exId),
            bodyPart: item.bodyPart || (ex ? ex.muscle : ''),
            sets,
          } : null;
        }).filter(Boolean);
        if (!exercises.length) { toast('Add at least one exercise with reps or weight'); return; }
        const isoDate = draft.date ? new Date(draft.date + 'T12:00:00').toISOString() : new Date().toISOString();
        const entry = {
          id: isEdit ? draft.id : ('w_' + Date.now()),
          name: (draft.name || 'Custom Workout').trim(),
          date: isoDate,
          durationMin: Math.max(1, Number(draft.durationMin) || 45),
          exercises,
        };
        if (isEdit) {
          const idx = state.history.findIndex((w) => w.id === draft.id);
          if (idx >= 0) state.history[idx] = entry;
          else state.history.push(entry);
        } else {
          state.history.push(entry);
        }
        state.history.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
        saveState();
        cloudCall('saveWorkout', entry);
        closeModal();
        render();
        toast(isEdit ? 'Workout updated!' : 'Workout saved to History!');
      };
    };

    draw();
  }

  function finishWorkout() {
    const aw = state.activeWorkout;
    if (!aw) return;
    const completed = aw.exercises
      .map((item) => {
        const ex = getEx(item.exId);
        const keptSets = item.sets.filter((s) => s.done || (s.w !== '' && s.r !== ''));
        return keptSets.length ? { exId: item.exId, name: ex ? ex.name : item.exId, bodyPart: ex ? ex.muscle : '', sets: keptSets } : null;
      })
      .filter(Boolean);

    if (!completed.length) {
      toast('Log at least one set before finishing');
      return;
    }

    const durationMin = Math.max(1, Math.round((Date.now() - new Date(aw.startedAt).getTime()) / 60000));
    const entry = {
      id: aw.id,
      name: aw.name,
      date: new Date().toISOString(),
      durationMin,
      exercises: completed,
    };
    state.history.unshift(entry);
    state.activeWorkout = null;
    restTimer.remaining = 0;
    restTimer.running = false;
    clearInterval(restTimer.interval);
    updateRestUI();
    saveState();
    cloudCall('saveWorkout', entry);
    cloudCall('savePrefs', { gen: state.gen, activeWorkout: null });
    setView('history');
    toast('Workout saved!');
  }

  function openGuideModal(exId) {
    const ex = getEx(exId);
    if (!ex) return;
    const eq = getEquip(ex.equip);
    const modelType = window.Revo3D ? window.Revo3D.mapEquipToModel(ex.equip, ex.id) : 'rack';
    const muscleHtml = window.RevoMuscles ? window.RevoMuscles.renderDiagram(ex) : '';
    const guideHtml = window.RevoGuides ? window.RevoGuides.renderGuide(ex) : '';
    openModal(`
      <div class="row-between" style="margin-bottom:10px;">
        <div>
          <h3 class="card-title">${esc(ex.name)}</h3>
          <div class="muted tiny mono" style="margin-top:3px;">${eq ? zoneBadge(eq.zone) : ''} ${esc(eq ? eq.name : '')}</div>
        </div>
        <button class="btn ghost sm" id="m-close">✕</button>
      </div>
      <div class="obsidian-module" style="padding:14px;">
        <div class="lo-split-stage">
          <div class="lo-split-left">
            <canvas class="lo-3d-canvas" id="guide-3d-canvas" style="height:210px;"></canvas>
            <div class="lo-3d-hud"><span class="lo-3d-dot"></span><span>${esc(eq ? eq.name : 'Machine')}</span></div>
          </div>
          <div class="lo-split-right">${muscleHtml}</div>
        </div>
        ${guideHtml}
      </div>
    `);
    document.getElementById('m-close').onclick = closeModal;
    if (window.Revo3D) window.Revo3D.mount('guide-3d-canvas', modelType);
  }

  function openSwapModal(exIdx) {
    const item = state.activeWorkout.exercises[exIdx];
    const current = getEx(item.exId);
    if (!current) return;
    const swapIds = current.swaps || [];
    const candidates = [
      ...swapIds.map((id) => getEx(id)).filter(Boolean),
      ...state.exercises.filter((e) => e.muscle === current.muscle && e.id !== current.id && !swapIds.includes(e.id)),
    ];

    openModal(`
      <div class="row-between" style="margin-bottom:12px;">
        <div>
          <h3 class="card-title">Machine taken? Swap exercise</h3>
          <div class="muted tiny">Replacing ${esc(current.name)}</div>
        </div>
        <button class="btn ghost sm" id="m-close">✕</button>
      </div>
      ${candidates.map((c) => {
        const eq = getEquip(c.equip);
        const last = getBestSet(c.id);
        return `
          <button class="list-item" data-pick-swap="${esc(c.id)}">
            <div>
              <div style="font-weight:700;">${esc(c.name)}</div>
              <div class="muted tiny" style="margin-top:3px;">${eq ? zoneBadge(eq.zone) : ''} ${esc(eq ? eq.name : '')}</div>
            </div>
            <div class="muted tiny mono">${last ? `Best ${last.w}×${last.r}` : 'New'}</div>
          </button>
        `;
      }).join('') || '<div class="empty-state">No alternatives found.</div>'}
    `);

    document.getElementById('m-close').onclick = closeModal;
    document.querySelectorAll('[data-pick-swap]').forEach((btn) => {
      btn.onclick = () => {
        const newId = btn.dataset.pickSwap;
        const last = getLastPerformance(newId);
        item.exId = newId;
        item.sets = item.sets.map((s, i) => ({
          w: last && last[i] ? last[i].w : (last && last[0] ? last[0].w : ''),
          r: last && last[i] ? last[i].r : (last && last[0] ? last[0].r : ''),
          done: false,
          warmup: s.warmup,
        }));
        saveState();
        closeModal();
        render();
        toast(`Swapped to ${(getEx(newId) || {}).name}`);
      };
    });
  }

  function openAddExerciseModal() {
    let pickGroup = 'all';
    let pickQuery = '';

    const groupOfEx = (e) => {
      if (e.muscle === 'chest') return 'chest';
      if (e.muscle === 'shoulders') return 'shoulders';
      if (e.muscle === 'back') return 'back';
      if (e.muscle === 'biceps' || e.muscle === 'triceps') return 'arms';
      if (['quads', 'hamstrings', 'glutes', 'calves'].includes(e.muscle)) return 'legs';
      if (e.muscle === 'core') return 'core';
      return 'cardio';
    };

    const draw = () => {
      const addedIds = new Set((state.activeWorkout ? state.activeWorkout.exercises : []).map((x) => x.exId));
      const term = pickQuery.trim().toLowerCase();
      const filtered = state.exercises.filter((e) => {
        if (pickGroup !== 'all' && groupOfEx(e) !== pickGroup) return false;
        if (term && !e.name.toLowerCase().includes(term) && !e.muscle.toLowerCase().includes(term)) return false;
        return true;
      });

      const chips = `<button type="button" class="chip ${pickGroup === 'all' ? 'active' : ''}" data-pg="all" style="min-height:30px;padding:0 10px;font-size:10px;">All</button>` +
        GYM_MUSCLE_GROUPS.map((g) => `<button type="button" class="chip ${pickGroup === g.id ? 'active' : ''}" data-pg="${g.id}" style="min-height:30px;padding:0 10px;font-size:10px;">${esc(g.label.replace(' & Recovery', ''))}</button>`).join('');

      const cards = filtered.map((e) => {
        const eq = getEquip(e.equip);
        const modelType = window.Revo3D ? window.Revo3D.mapEquipToModel(e.equip, e.id) : 'rack';
        const isAdded = addedIds.has(e.id);
        return `
          <div class="lo-picker-card ${isAdded ? 'added' : ''}" data-add-id="${esc(e.id)}" role="button" tabindex="0">
            <button type="button" class="lo-picker-thumb" data-preview-ex="${esc(e.id)}" title="Preview 3D machine, muscles &amp; guide" style="padding:0;cursor:pointer;">
              <canvas data-pick-model="${esc(modelType)}"></canvas>
            </button>
            <div style="flex:1;min-width:0;cursor:pointer;">
              <div style="font-weight:700;font-size:13px;text-transform:uppercase;">${esc(e.name)}</div>
              <div class="muted tiny mono" style="margin-top:2px;">${eq ? zoneBadge(eq.zone) : ''} ${esc(e.muscle)} · ${esc(e.reps)}</div>
            </div>
            <span class="lo-picker-plus" title="${isAdded ? 'Remove from workout' : 'Add to workout'}">${isAdded ? '✓' : '+'}</span>
          </div>
        `;
      }).join('');

      const count = state.activeWorkout ? state.activeWorkout.exercises.length : 0;
      openModal(`
        <div class="row-between" style="margin-bottom:10px;">
          <div>
            <h3 class="card-title">Select Machines</h3>
            <div class="muted tiny mono">Tap card to add/remove · Tap 3D image to preview (${count} selected)</div>
          </div>
          <button type="button" class="btn primary sm" id="m-close">Done</button>
        </div>
        <div class="chip-grid" style="margin-bottom:8px;">${chips}</div>
        <input class="input" id="m-search" placeholder="Optional filter…" value="${esc(pickQuery)}" style="min-height:36px;font-size:13px;margin-bottom:10px;" />
        <div class="lo-picker-grid">${cards || '<div class="empty-state">No machines match that filter.</div>'}</div>
      `);

      document.getElementById('m-close').onclick = () => {
        closeModal();
        render();
      };
      document.querySelectorAll('[data-pg]').forEach((b) => b.onclick = () => {
        pickGroup = b.dataset.pg;
        draw();
      });
      document.getElementById('m-search').oninput = (ev) => {
        pickQuery = ev.target.value;
        draw();
        const inp = document.getElementById('m-search');
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      };

      const toggleExercise = (exId) => {
        const ex = getEx(exId);
        if (!ex || !state.activeWorkout) return;
        const existingIdx = state.activeWorkout.exercises.findIndex((x) => x.exId === ex.id);
        if (existingIdx >= 0) {
          state.activeWorkout.exercises.splice(existingIdx, 1);
          saveState();
          toast(`Removed ${ex.name}`);
        } else {
          const last = getLastPerformance(ex.id);
          state.activeWorkout.exercises.push({
            exId: ex.id,
            rest: ex.rest || 90,
            sets: [0, 1, 2].map((i) => ({
              w: last && last[i] ? last[i].w : '',
              r: last && last[i] ? last[i].r : '',
              done: false,
              warmup: false,
            })),
          });
          saveState();
          toast(`Added ${ex.name}`);
        }
      };

      // Tap 3D thumbnail to preview machine + muscles + guide, with Back to Picker
      document.querySelectorAll('[data-preview-ex]').forEach((btn) => {
        btn.onclick = (ev) => {
          ev.stopPropagation();
          const ex = getEx(btn.dataset.previewEx);
          if (!ex) return;
          const eq = getEquip(ex.equip);
          const modelType = window.Revo3D ? window.Revo3D.mapEquipToModel(ex.equip, ex.id) : 'rack';
          const muscleHtml = window.RevoMuscles ? window.RevoMuscles.renderDiagram(ex) : '';
          const guideHtml = window.RevoGuides ? window.RevoGuides.renderGuide(ex) : '';
          const isAdded = state.activeWorkout && state.activeWorkout.exercises.some((x) => x.exId === ex.id);
          openModal(`
            <div class="row-between" style="margin-bottom:10px;">
              <button type="button" class="btn ghost sm" id="m-back">← Back</button>
              <button type="button" class="btn ${isAdded ? 'danger' : 'primary'} sm" id="m-toggle-ex">${isAdded ? 'Remove from Workout' : '+ Add to Workout'}</button>
            </div>
            <div style="margin-bottom:10px;">
              <h3 class="card-title">${esc(ex.name)}</h3>
              <div class="muted tiny mono" style="margin-top:3px;">${eq ? zoneBadge(eq.zone) : ''} ${esc(eq ? eq.name : '')} · ${esc(ex.reps)}</div>
            </div>
            <div class="obsidian-module" style="padding:14px;">
              <div class="lo-split-stage">
                <div class="lo-split-left">
                  <canvas class="lo-3d-canvas" id="pick-preview-3d" style="height:210px;"></canvas>
                  <div class="lo-3d-hud"><span class="lo-3d-dot"></span><span>${esc(eq ? eq.name : 'Machine')}</span></div>
                </div>
                <div class="lo-split-right">${muscleHtml}</div>
              </div>
              ${guideHtml}
            </div>
          `);
          document.getElementById('m-back').onclick = () => draw();
          document.getElementById('m-toggle-ex').onclick = () => {
            toggleExercise(ex.id);
            draw();
          };
          if (window.Revo3D) window.Revo3D.mount('pick-preview-3d', modelType);
        };
      });

      document.querySelectorAll('[data-add-id]').forEach((card) => {
        card.onclick = () => {
          toggleExercise(card.dataset.addId);
          draw();
        };
      });

      if (window.Revo3D && window.Revo3D.renderThumb) {
        document.querySelectorAll('canvas[data-pick-model]').forEach((cv) => {
          window.Revo3D.renderThumb(cv, cv.dataset.pickModel);
        });
      }
    };

    draw();
  }

  // ---------- View: Generate ----------
  function renderGenerate(root) {
    const g = state.gen;
    if (!lastGenerated) lastGenerated = generateWorkout(g);

    const splitChips = Object.entries(DATA.splits).map(([k, v]) =>
      `<button class="chip ${g.split === k ? 'active' : ''}" data-split="${k}">${esc(v.label)}</button>`
    ).join('');
    const goalChips = Object.entries(DATA.goals).map(([k, v]) =>
      `<button class="chip ${g.goal === k ? 'active' : ''}" data-goal="${k}">${esc(v.label)}</button>`
    ).join('');
    const durChips = [30, 45, 60].map((d) =>
      `<button class="chip ${g.duration === d ? 'active' : ''}" data-dur="${d}">${d} min</button>`
    ).join('');

    if (selectedGenExIdx >= lastGenerated.exercises.length) selectedGenExIdx = 0;
    const planRows = lastGenerated.exercises.map((item, idx) => {
      const ex = getEx(item.exId);
      const eq = ex ? getEquip(ex.equip) : null;
      return `
        <button type="button" class="list-item lo-gen-row ${idx === selectedGenExIdx ? 'active' : ''}" data-gen-ex="${idx}">
          <div style="display:flex;align-items:center;gap:12px;min-width:0;">
            <span class="mono" style="color:var(--amber);font-weight:700;font-size:12px;">${String(idx + 1).padStart(2, '0')}</span>
            <div style="min-width:0;text-align:left;">
              <div style="font-weight:600;text-transform:uppercase;font-size:13px;">${esc(ex ? ex.name : item.exId)}</div>
              <div class="muted tiny" style="margin-top:3px;">${eq ? zoneBadge(eq.zone) : ''} ${esc(eq ? eq.name : '')}</div>
            </div>
          </div>
          <div class="tiny mono" style="text-align:right;color:var(--obsidian-ink);white-space:nowrap;">${lastGenerated.setsPerEx} × ${esc(item.targetReps)}</div>
        </button>
      `;
    }).join('');

    const focusedGen = lastGenerated.exercises[selectedGenExIdx] || lastGenerated.exercises[0];
    const focusedGenEx = focusedGen ? getEx(focusedGen.exId) : null;
    const focusedGenEq = focusedGenEx ? getEquip(focusedGenEx.equip) : null;
    const genModel = focusedGenEx && window.Revo3D
      ? window.Revo3D.mapEquipToModel(focusedGenEx.equip, focusedGenEx.id)
      : 'rack';
    const genMuscleHtml = focusedGenEx && window.RevoMuscles
      ? window.RevoMuscles.renderDiagram(focusedGenEx)
      : '';
    const genGuideHtml = focusedGenEx && window.RevoGuides
      ? window.RevoGuides.renderGuide(focusedGenEx)
      : '';

    root.innerHTML = `
      <div class="lo-page-head">
        <h1>Workout Builder</h1>
        <span class="lo-page-idx">02 / 04 · Generate</span>
      </div>

      <section class="obsidian-module reg-marks lo-observe">
        <div class="lo-amber-bar">
          <span>Parameters · Workout Builder</span>
          <span>${esc(g.duration)} min · ${esc(g.goal)}</span>
        </div>

        <div class="field" style="margin-bottom:14px;">
          <label>01 · Split</label>
          <div class="chip-grid">${splitChips}</div>
        </div>

        <div class="field" style="margin-bottom:14px;">
          <label>02 · Goal</label>
          <div class="chip-grid">${goalChips}</div>
        </div>

        <div class="field" style="margin-bottom:14px;">
          <label>03 · Time Available</label>
          <div class="chip-grid">${durChips}</div>
        </div>

        <div class="grid-2">
          <div class="toggle-row">
            <div>
              <div style="font-weight:600;font-size:13px;text-transform:uppercase;">Busy gym mode</div>
              <div class="muted tiny">Favors dumbbells, cables &amp; pin machines</div>
            </div>
            <button class="switch ${g.busy ? 'on' : ''}" id="tgl-busy" aria-label="Toggle busy gym mode"></button>
          </div>
          <div class="toggle-row">
            <div>
              <div style="font-weight:600;font-size:13px;text-transform:uppercase;">Add Turf Finisher</div>
              <div class="muted tiny">Sled, ropes or incline walk at the end</div>
            </div>
            <button class="switch ${g.finisher ? 'on' : ''}" id="tgl-finisher" aria-label="Toggle turf finisher"></button>
          </div>
        </div>
      </section>

      <section class="lo-showcase lo-reveal lo-observe">
        <div class="lo-showcase-body">
          <div class="lo-showcase-top">
            <div>
              <div class="mono tiny" style="color:var(--amber);letter-spacing:0.08em;text-transform:uppercase;">Generated Blueprint</div>
              <h2 class="lo-showcase-title" style="margin-top:4px;margin-bottom:0;">${esc(lastGenerated.name)}</h2>
              <div class="muted tiny mono" style="margin-top:4px;">Ordered by floor zone · ${lastGenerated.exercises.length} exercises</div>
            </div>
            <button class="btn ghost sm" id="btn-shuffle">↻ Shuffle</button>
          </div>

          <div class="lo-split-stage">
            <div class="lo-split-left">
              <canvas class="lo-3d-canvas" id="gen-3d-canvas" aria-label="3D generated machine wireframe"></canvas>
              <div class="lo-3d-hud">
                <span class="lo-3d-dot"></span>
                <span id="gen-3d-label">${esc(focusedGenEq ? focusedGenEq.name : '3D Machine')}</span>
                <span>· Drag to orbit</span>
              </div>
            </div>
            <div class="lo-split-right" id="gen-muscle-wrap">
              ${genMuscleHtml}
            </div>
          </div>

          <div id="gen-guide-wrap">${genGuideHtml}</div>

          <div>${planRows}</div>

          <div class="row" style="margin-top:4px;">
            <button class="lo-amber-btn" id="btn-start-gen" style="flex:1;">Start Session →</button>
            <button class="btn ghost" id="btn-save-tpl" style="flex:1;">Save Template</button>
          </div>
        </div>
      </section>
    `;

    root.querySelectorAll('[data-split]').forEach((b) => b.onclick = () => {
      g.split = b.dataset.split;
      lastGenerated = generateWorkout(g);
      saveState(); render();
    });
    root.querySelectorAll('[data-goal]').forEach((b) => b.onclick = () => {
      g.goal = b.dataset.goal;
      lastGenerated = generateWorkout(g);
      saveState(); render();
    });
    root.querySelectorAll('[data-dur]').forEach((b) => b.onclick = () => {
      g.duration = Number(b.dataset.dur);
      lastGenerated = generateWorkout(g);
      saveState(); render();
    });
    document.getElementById('tgl-busy').onclick = () => {
      g.busy = !g.busy;
      lastGenerated = generateWorkout(g);
      saveState(); render();
    };
    document.getElementById('tgl-finisher').onclick = () => {
      g.finisher = !g.finisher;
      lastGenerated = generateWorkout(g);
      saveState(); render();
    };
    document.getElementById('btn-shuffle').onclick = () => {
      lastGenerated = generateWorkout(g);
      render();
    };
    document.getElementById('btn-start-gen').onclick = () => {
      startWorkoutFromPlan(
        lastGenerated.name,
        lastGenerated.exercises.map((e) => ({ exId: e.exId, sets: lastGenerated.setsPerEx, rest: e.rest }))
      );
    };
    document.getElementById('btn-save-tpl').onclick = () => {
      const tpl = {
        id: 'tpl_' + Date.now(),
        name: lastGenerated.name,
        split: g.split,
        exercises: lastGenerated.exercises.map((e) => e.exId),
      };
      state.templates.unshift(tpl);
      saveState();
      cloudCall('saveTemplate', tpl);
      toast('Saved to Quick-Start Templates');
    };
    const genViewer = window.Revo3D ? window.Revo3D.mount('gen-3d-canvas', genModel) : null;
    root.querySelectorAll('[data-gen-ex]').forEach((b) => b.onclick = () => {
      const idx = Number(b.dataset.genEx);
      selectedGenExIdx = idx;
      root.querySelectorAll('[data-gen-ex]').forEach((btn, i) => btn.classList.toggle('active', i === idx));
      const item = lastGenerated.exercises[idx];
      const ex = item ? getEx(item.exId) : null;
      if (ex && genViewer && window.Revo3D) {
        genViewer.setModel(window.Revo3D.mapEquipToModel(ex.equip, ex.id));
        const lbl = document.getElementById('gen-3d-label');
        const eq = getEquip(ex.equip);
        if (lbl) lbl.textContent = eq ? eq.name : ex.name;
        const mWrap = document.getElementById('gen-muscle-wrap');
        if (mWrap && window.RevoMuscles) mWrap.innerHTML = window.RevoMuscles.renderDiagram(ex);
        const gWrap = document.getElementById('gen-guide-wrap');
        if (gWrap && window.RevoGuides) gWrap.innerHTML = window.RevoGuides.renderGuide(ex);
      }
    });
    initScrollMotion();
  }

  // ---------- View: My Gym ----------
  const GYM_MUSCLE_GROUPS = [
    { id: 'chest', label: 'Chest' },
    { id: 'shoulders', label: 'Shoulders' },
    { id: 'back', label: 'Back' },
    { id: 'arms', label: 'Arms' },
    { id: 'legs', label: 'Legs' },
    { id: 'core', label: 'Core' },
    { id: 'cardio', label: 'Cardio & Recovery' },
  ];

  function getEquipMuscleGroup(eqId) {
    const id = String(eqId || '');
    if (id.includes('cardio') || id.includes('turf') || id.includes('recovery')) return 'cardio';
    if (id.includes('reformer')) return 'core';
    const anat = window.RevoMuscles ? window.RevoMuscles.mapEquipToAnatomy(eqId) : null;
    const primary = (anat && anat.primary && anat.primary[0]) || '';
    const reg = window.REVO_ANATOMY;
    const meta = reg && primary ? reg.get(primary) : null;
    if (meta && meta.category) {
      if (meta.category === 'chest') return 'chest';
      if (meta.category === 'shoulders') return 'shoulders';
      if (meta.category === 'back') return 'back';
      if (meta.category === 'arms') return 'arms';
      if (meta.category === 'legs') return 'legs';
      if (meta.category === 'core') return 'core';
    }
    return 'cardio';
  }

  function renderGym(root) {
    const groupChips = `<button class="chip ${gymZoneFilter === 'all' ? 'active' : ''}" data-z="all">All Muscles</button>` +
      GYM_MUSCLE_GROUPS.map((g) => `<button class="chip ${gymZoneFilter === g.id ? 'active' : ''}" data-z="${g.id}">${esc(g.label)}</button>`).join('');

    const term = gymSearch.trim().toLowerCase();
    const list = state.equipment.filter((eq) => {
      const grp = getEquipMuscleGroup(eq.id);
      if (gymZoneFilter !== 'all' && grp !== gymZoneFilter) return false;
      if (term && !eq.name.toLowerCase().includes(term) && !(eq.note || '').toLowerCase().includes(term)) return false;
      return true;
    });

    const renderMachineCard = (eq) => {
      const modelType = window.Revo3D ? window.Revo3D.mapEquipToModel(eq.id, '') : 'rack';
      const thumbInner = eq.image
        ? `<img src="${eq.image}" alt="${esc(eq.name)}" />`
        : `<canvas data-thumb-model="${esc(modelType)}"></canvas>`;
      return `
        <div class="lo-machine-card ${eq.verified === false ? 'off' : ''}">
          <div class="lo-machine-body">
            <button type="button" class="lo-machine-thumb" data-preview-eq="${esc(eq.id)}" title="${eq.image ? 'View photo &amp; muscle diagram' : 'Open orbiting 3D &amp; muscle view'}">
              ${thumbInner}
            </button>
            <div style="flex:1;min-width:0;">
              <div class="lo-machine-head">
                <div style="min-width:0;">
                  <div class="lo-machine-name">${esc(eq.name)}</div>
                  <div class="muted tiny mono" style="margin-top:4px;">${zoneBadge(eq.zone)} · ${esc(eq.loadType)}${eq.count > 1 ? ` · ×${eq.count}` : ''}</div>
                </div>
                <button class="switch ${eq.verified !== false ? 'on' : ''}" data-toggle-eq="${esc(eq.id)}" title="Include in generator"></button>
              </div>
            </div>
          </div>
          <input class="input mono" style="min-height:36px;font-size:12px;" placeholder="Seat height, pin setting, or floor location note…" value="${esc(eq.note || '')}" data-note-eq="${esc(eq.id)}" />
        </div>
      `;
    };

    const groupedHtml = GYM_MUSCLE_GROUPS
      .map((g) => {
        const items = list.filter((eq) => getEquipMuscleGroup(eq.id) === g.id);
        if (!items.length) return '';
        return `
          <div class="lo-group-head">
            <h3 class="lo-group-title">${esc(g.label)}</h3>
            <span class="mono tiny muted">${items.length} ${items.length === 1 ? 'machine' : 'machines'}</span>
          </div>
          <div class="grid-2">${items.map(renderMachineCard).join('')}</div>
        `;
      })
      .filter(Boolean)
      .join('');

    const activeCount = state.equipment.filter((e) => e.verified !== false).length;
    const notesCount = state.equipment.filter((e) => (e.note || '').trim().length > 0).length;
    const activeGroups = new Set(state.equipment.filter((e) => e.verified !== false).map((e) => getEquipMuscleGroup(e.id))).size;

    root.innerHTML = `
      <div class="lo-page-head">
        <h1>My Gym</h1>
        <span class="lo-page-idx">03 / 04 · Muscles</span>
      </div>

      <section class="obsidian-module reg-marks lo-observe">
        <div class="lo-amber-bar">
          <span>${esc(DATA.gym.address)}</span>
          <span>${esc(DATA.gym.area)}</span>
        </div>

        <div class="lo-tele-grid" style="grid-template-columns:repeat(3,1fr);margin-bottom:14px;">
          <div class="lo-tele-box">
            <div class="lo-tele-num">${activeCount}</div>
            <div class="lo-tele-lbl">Active</div>
          </div>
          <div class="lo-tele-box">
            <div class="lo-tele-num">${activeGroups}</div>
            <div class="lo-tele-lbl">Muscle Groups</div>
          </div>
          <div class="lo-tele-box">
            <div class="lo-tele-num">${notesCount}</div>
            <div class="lo-tele-lbl">Pin Notes</div>
          </div>
        </div>

        <div class="row-between" style="margin-bottom:10px;">
          <div class="muted tiny">Grouped by target muscle. Tap any 3D render to open the orbiting view + muscles.</div>
          <button class="lo-amber-btn" id="btn-add-eq" style="min-height:36px;padding:0 16px;font-size:11px;">+ Machine</button>
        </div>

        <input class="input mono" id="gym-search" placeholder="Filter machines or notes…" value="${esc(gymSearch)}" style="margin-bottom:10px;font-size:13px;" />
        <div class="chip-grid">${groupChips}</div>
      </section>

      ${groupedHtml || '<div class="card empty-state">No machines match that filter.</div>'}
    `;

    // Render crisp static 3D wireframe thumbnails for every visible machine card
    if (window.Revo3D && window.Revo3D.renderThumb) {
      root.querySelectorAll('canvas[data-thumb-model]').forEach((cv) => {
        window.Revo3D.renderThumb(cv, cv.dataset.thumbModel);
      });
    }

    root.querySelectorAll('[data-z]').forEach((b) => b.onclick = () => {
      gymZoneFilter = b.dataset.z; render();
    });
    document.getElementById('gym-search').oninput = (e) => {
      gymSearch = e.target.value;
      render();
      const el = document.getElementById('gym-search');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    };
    root.querySelectorAll('[data-preview-eq]').forEach((b) => b.onclick = () => {
      const eq = getEquip(b.dataset.previewEq);
      if (!eq) return;
      const modelType = window.Revo3D ? window.Revo3D.mapEquipToModel(eq.id, '') : 'rack';
      const eqAnat = window.RevoMuscles ? window.RevoMuscles.mapEquipToAnatomy(eq.id) : null;
      const muscleHtml = window.RevoMuscles ? window.RevoMuscles.renderDiagram(eqAnat) : '';
      const leftHtml = eq.image
        ? `<img src="${eq.image}" alt="${esc(eq.name)}" class="lo-photo-preview" /><div class="lo-3d-hud" style="margin-top:8px;"><span class="lo-3d-dot"></span><span>Machine Photo</span></div>`
        : `<canvas class="lo-3d-canvas" id="modal-3d-canvas" style="height:240px;"></canvas><div class="lo-3d-hud"><span class="lo-3d-dot"></span><span>${esc(getZone(eq.zone).name)}</span></div>`;
      openModal(`
        <div class="row-between" style="margin-bottom:10px;">
          <div>
            <h3 class="card-title">${esc(eq.name)}</h3>
            <div class="muted tiny mono" style="margin-top:3px;">${zoneBadge(eq.zone)} · ${esc(eq.loadType)}</div>
          </div>
          <button class="btn ghost sm" id="m-close">✕</button>
        </div>
        <div class="obsidian-module" style="padding:14px;">
          <div class="lo-split-stage">
            <div class="lo-split-left">${leftHtml}</div>
            <div class="lo-split-right">${muscleHtml}</div>
          </div>
        </div>
        ${eq.note ? `<div class="note-box" style="margin-top:10px;">${esc(eq.note)}</div>` : ''}
      `);
      document.getElementById('m-close').onclick = closeModal;
      if (!eq.image && window.Revo3D) window.Revo3D.mount('modal-3d-canvas', modelType);
    });
    root.querySelectorAll('[data-toggle-eq]').forEach((b) => b.onclick = () => {
      const eq = getEquip(b.dataset.toggleEq);
      if (eq) {
        eq.verified = eq.verified === false;
        saveState();
        cloudCall('saveGym', state.equipment);
        render();
      }
    });
    root.querySelectorAll('[data-note-eq]').forEach((inp) => {
      inp.onchange = () => {
        const eq = getEquip(inp.dataset.noteEq);
        if (eq) {
          eq.note = inp.value;
          saveState();
          cloudCall('saveGym', state.equipment);
          toast('Note saved');
        }
      };
    });
    document.getElementById('btn-add-eq').onclick = () => {
      let pendingImage = '';
      openModal(`
        <div class="row-between" style="margin-bottom:12px;">
          <h3 class="card-title">Add Machine / Station</h3>
          <button class="btn ghost sm" id="m-close">✕</button>
        </div>
        <div class="field" style="margin-bottom:10px;">
          <label>Name</label>
          <input class="input" id="new-eq-name" placeholder="e.g. Pendulum Squat" />
        </div>
        <div class="field" style="margin-bottom:10px;">
          <label>Zone</label>
          <select class="select" id="new-eq-zone">
            ${DATA.zones.map((z) => `<option value="${z.id}">${esc(z.name)}</option>`).join('')}
          </select>
        </div>
        <div class="field" style="margin-bottom:10px;">
          <label>Machine Photo (Optional)</label>
          <input class="input" id="new-eq-photo" type="file" accept="image/*" style="padding:7px 10px;" />
          <div id="new-eq-photo-preview" style="margin-top:8px;"></div>
        </div>
        <div class="field" style="margin-bottom:14px;">
          <label>Pin / Setup Note</label>
          <input class="input" id="new-eq-note" placeholder="Optional note" />
        </div>
        <button class="btn primary block" id="new-eq-save">Add to My Gym</button>
      `);
      document.getElementById('m-close').onclick = closeModal;
      document.getElementById('new-eq-photo').onchange = (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) { pendingImage = ''; document.getElementById('new-eq-photo-preview').innerHTML = ''; return; }
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const maxDim = 480;
            const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
            const cv = document.createElement('canvas');
            cv.width = Math.max(1, Math.round(img.width * scale));
            cv.height = Math.max(1, Math.round(img.height * scale));
            cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
            pendingImage = cv.toDataURL('image/jpeg', 0.72);
            const prev = document.getElementById('new-eq-photo-preview');
            if (prev) prev.innerHTML = `<img src="${pendingImage}" alt="Machine preview" class="lo-photo-preview" />`;
          };
          img.src = String(reader.result);
        };
        reader.readAsDataURL(file);
      };
      document.getElementById('new-eq-save').onclick = () => {
        const name = document.getElementById('new-eq-name').value.trim();
        if (!name) return toast('Enter a machine name');
        state.equipment.unshift({
          id: 'custom_' + Date.now(),
          name,
          zone: document.getElementById('new-eq-zone').value,
          loadType: 'plate',
          barWeight: 0,
          step: 2.5,
          count: 1,
          verified: true,
          note: document.getElementById('new-eq-note').value.trim(),
          ...(pendingImage ? { image: pendingImage } : {}),
        });
        saveState();
        cloudCall('saveGym', state.equipment);
        closeModal();
        render();
        toast(`Added ${name}`);
      };
    };
    initScrollMotion();
  }

  // ---------- View: History & Backup ----------
  function renderHistory(root) {
    const totalVolume = state.history.reduce((sum, w) =>
      sum + w.exercises.reduce((es, e) =>
        es + e.sets.reduce((ss, s) => ss + ((Number(s.w) || 0) * (Number(s.r) || 0)), 0), 0), 0);

    const prs = state.exercises
      .map((ex) => ({ ex, best: getBestSet(ex.id) }))
      .filter((x) => x.best)
      .slice(0, 6);

    const histHtml = state.history.length ? state.history.map((w) => {
      const vol = Math.round(w.exercises.reduce((es, e) =>
        es + e.sets.reduce((ss, s) => ss + ((Number(s.w) || 0) * (Number(s.r) || 0)), 0), 0));
      return `
        <div class="card">
          <div class="row-between" style="margin-bottom:8px;">
            <div>
              <h3 class="card-title">${esc(w.name)}</h3>
              <div class="muted tiny">${fmtDate(w.date)} · ${w.durationMin || 0} min · ${vol.toLocaleString()} kg volume</div>
            </div>
            <div class="row" style="flex-wrap:nowrap;gap:6px;">
              <button class="btn ghost sm" data-edit-w="${esc(w.id)}">Edit</button>
              <button class="btn danger sm" data-del-w="${esc(w.id)}">Delete</button>
            </div>
          </div>
          ${w.exercises.map((e) => {
            const bp = e.bodyPart || (getEx(e.exId) || {}).muscle || '';
            const bpTag = bp ? `<span class="zone-badge" style="margin-left:6px;font-size:9px;padding:1px 6px;">${esc(bodyPartLabel(bp))}</span>` : '';
            return `
            <div class="row-between tiny" style="padding:5px 0;border-top:1px solid var(--line-soft);">
              <span style="font-weight:600;">${esc(e.name)}${bpTag}</span>
              <span class="muted mono">${e.sets.map((s) => `${s.w || 0}×${s.r || 0}`).join(', ')}</span>
            </div>`;
          }).join('')}
        </div>
      `;
    }).join('') : '<div class="card empty-state">No logged workouts yet. Hit Train or Generate to log your first session!</div>';

    root.innerHTML = `
      <div class="lo-page-head">
        <h1>Telemetry Log</h1>
        <div class="row" style="flex-wrap:nowrap;">
          <button class="lo-amber-btn" id="btn-log-past" style="min-height:36px;padding:0 14px;font-size:11px;">+ Log Past Workout</button>
          <span class="lo-page-idx">04 / 04</span>
        </div>
      </div>

      <div class="stat-row">
        <div class="stat-box">
          <div class="stat-val">${state.history.length}</div>
          <div class="stat-lbl">Sessions</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${totalVolume >= 1000 ? (totalVolume / 1000).toFixed(1) + 't' : Math.round(totalVolume)}</div>
          <div class="stat-lbl">Total Load</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${prs.length}</div>
          <div class="stat-lbl">Tracked PRs</div>
        </div>
      </div>

      <section class="obsidian-module reg-marks lo-observe">
        <div class="lo-amber-bar">
          <span>Cloud Sync · Firebase</span>
          <span id="cloud-badge">${esc(getCloudBadge())}</span>
        </div>
        ${renderCloudCardBody()}
      </section>

      ${prs.length ? `
        <div class="card">
          <h3 class="card-title" style="margin-bottom:10px;">Personal Bests (Est. 1RM)</h3>
          <div class="grid-3">
            ${prs.map(({ ex, best }) => `
              <div class="lo-pr-tile">
                <div class="tiny muted mono" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;">${esc(ex.name)}</div>
                <div class="lo-pr-val">${best.w} kg × ${best.r}</div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <section class="obsidian-module lo-observe" style="padding:16px 20px;">
        <div class="row-between" style="margin-bottom:8px;">
          <h3 class="card-title" style="color:var(--obsidian-ink);">Manual Backup (JSON)</h3>
          <span class="mono tiny muted">OFFLINE SNAPSHOT</span>
        </div>
        <div class="muted tiny" style="margin-bottom:12px;">
          Export a local JSON snapshot anytime, or import one to restore workouts.
        </div>
        <div class="row">
          <button class="btn ghost sm" id="btn-export">⬇ Export JSON</button>
          <label class="btn ghost sm" style="cursor:pointer;">
            ⬆ Import JSON
            <input type="file" id="inp-import" accept="application/json,.json" hidden />
          </label>
          <button class="btn danger sm" id="btn-reset">Reset App</button>
        </div>
      </section>

      <div class="lo-section-head" style="padding-top:4px;">
        <div class="lo-section-kicker">${String(state.history.length).padStart(2, '0')} Logged</div>
        <h2 class="lo-section-title" style="font-size:clamp(22px,4vw,30px);">Workout Log</h2>
      </div>
      ${histHtml}
    `;

    wireCloudButtons();
    const btnLogPast = document.getElementById('btn-log-past');
    if (btnLogPast) btnLogPast.onclick = openLogPastWorkoutModal;
    initScrollMotion();

    root.querySelectorAll('[data-edit-w]').forEach((b) => b.onclick = () => {
      const target = state.history.find((w) => w.id === b.dataset.editW);
      if (target) openLogPastWorkoutModal(target);
    });
    root.querySelectorAll('[data-del-w]').forEach((b) => b.onclick = () => {
      if (!confirm('Delete this workout from history?')) return;
      const id = b.dataset.delW;
      state.history = state.history.filter((w) => w.id !== id);
      saveState();
      cloudCall('deleteWorkout', id);
      render();
    });

    document.getElementById('btn-export').onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `gymlog-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      toast('Exported backup JSON');
    };

    document.getElementById('inp-import').onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result));
          if (!imported || !Array.isArray(imported.history)) throw new Error('Invalid');
          state = { ...DEFAULT_STATE(), ...imported };
          saveState();
          render();
          toast('Imported backup!');
        } catch {
          toast('Could not read that JSON file');
        }
      };
      reader.readAsText(file);
    };

    document.getElementById('btn-reset').onclick = () => {
      if (!confirm('Clear all local workouts and custom notes?')) return;
      localStorage.removeItem(STORAGE_KEY);
      state = DEFAULT_STATE();
      lastGenerated = null;
      render();
      toast('Reset to default gym catalog');
    };
  }

  // ---------- Plate Calculator ----------
  function openPlateCalc() {
    openModal(`
      <div class="row-between" style="margin-bottom:12px;">
        <div>
          <h3 class="card-title">Plate Calculator (KG)</h3>
          <div class="muted tiny">Standard 20 kg Olympic bar · per side</div>
        </div>
        <button class="btn ghost sm" id="m-close">✕</button>
      </div>
      <div class="row" style="margin-bottom:10px;">
        <input class="num-input" id="pc-target" type="number" step="2.5" inputmode="decimal" value="80" style="text-align:left;padding:0 12px;" />
        <select class="select" id="pc-bar" style="width:130px;">
          <option value="20" selected>20 kg bar</option>
          <option value="15">15 kg bar</option>
          <option value="0">No bar</option>
        </select>
      </div>
      <div id="pc-out"></div>
    `);
    document.getElementById('m-close').onclick = closeModal;

    const calc = () => {
      const target = Number(document.getElementById('pc-target').value) || 0;
      const bar = Number(document.getElementById('pc-bar').value) || 0;
      const out = document.getElementById('pc-out');
      if (target < bar) {
        out.innerHTML = `<div class="muted tiny">Target is less than the ${bar} kg bar.</div>`;
        return;
      }
      let rem = (target - bar) / 2;
      const plates = [25, 20, 15, 10, 5, 2.5, 1.25];
      const used = [];
      for (const p of plates) {
        while (rem >= p - 0.001) {
          used.push(p);
          rem -= p;
        }
      }
      out.innerHTML = `
        <div class="muted tiny">Load <strong style="color:var(--ink);">${((target - bar) / 2).toFixed(2).replace(/\.00$/, '')} kg per side</strong>:</div>
        <div class="plate-chips">
          ${used.length ? used.map((p) => `<span class="plate-pill p${String(p)}">${p} kg</span>`).join('') : '<span class="muted tiny">Empty bar</span>'}
        </div>
        ${rem > 0.1 ? `<div class="muted tiny" style="margin-top:8px;">Remainder: ${rem.toFixed(2)} kg/side</div>` : ''}
      `;
    };
    calc();
    document.getElementById('pc-target').oninput = calc;
    document.getElementById('pc-bar').onchange = calc;
  }

  // ---------- Scroll-Driven Motion Engine (Light Origins) ----------
  let scrollObserver = null;
  let scrollRaf = 0;

  function applyScrollFrame() {
    scrollRaf = 0;
    const y = window.scrollY || 0;
    const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const prog = document.getElementById('scroll-progress');
    if (prog) prog.style.width = `${Math.min(100, (y / docH) * 100)}%`;

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Hero red C-ring rotates & barbell core drifts slightly with scroll
    const ring = document.getElementById('lo-c-ring');
    const core = document.getElementById('lo-barbell-core');
    if (ring) ring.style.transform = `rotate(${y * 0.22}deg)`;
    if (core) core.style.transform = `translateY(${Math.min(36, y * 0.08)}px) scale(${Math.max(0.92, 1 - y * 0.00025)})`;

    // Stone plate banner splits open with vermilion shutter blocks as you scroll past
    const shL = document.getElementById('lo-shutter-l');
    const shR = document.getElementById('lo-shutter-r');
    const pTxt = document.getElementById('lo-plate-text');
    if (shL && shR && pTxt) {
      const t = Math.min(1, Math.max(0, y / 280));
      shL.style.opacity = t > 0.06 ? String(Math.min(1, t * 1.4)) : '0';
      shR.style.opacity = shL.style.opacity;
      shL.style.transform = `translateX(${-t * 140}px)`;
      shR.style.transform = `translateX(${t * 140}px)`;
      pTxt.style.transform = `translateY(${t * -8}px)`;
      pTxt.style.opacity = String(Math.max(0.28, 1 - t * 0.55));
    }

    // Strong horizontal parallax drift on obsidian zone lines
    const maxShift = Math.min(120, Math.max(48, window.innerWidth * 0.22));
    document.querySelectorAll('.lo-zone-line[data-drift]').forEach((el) => {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      const drift = Number(el.dataset.drift) || 0;
      const shift = Math.max(-maxShift, Math.min(maxShift, center * 0.22 * drift));
      el.style.transform = `translateX(${shift}px)`;
    });

    // Floating capsule accents above editorial statement
    const capL = document.getElementById('lo-cap-l');
    const capR = document.getElementById('lo-cap-r');
    if (capL && capR) {
      const r = capL.getBoundingClientRect();
      const delta = (r.top - window.innerHeight * 0.5) * 0.04;
      capL.style.transform = `translateY(${delta}px) rotate(${-28 - delta * 0.4}deg)`;
      capR.style.transform = `translateY(${-delta}px) rotate(${28 + delta * 0.4}deg)`;
    }

    // Subtle parallax inside wireframe blueprint stage
    const wire = document.getElementById('lo-wireframe-wrap');
    if (wire) {
      const wr = wire.getBoundingClientRect();
      const wd = (wr.top - window.innerHeight * 0.5) * 0.035;
      wire.style.transform = `translateY(${Math.max(-18, Math.min(18, wd))}px)`;
    }
  }

  function onScrollTick() {
    if (!scrollRaf) scrollRaf = requestAnimationFrame(applyScrollFrame);
  }

  function initScrollMotion() {
    if (scrollObserver) scrollObserver.disconnect();
    const targets = document.querySelectorAll('.lo-observe');
    if ('IntersectionObserver' in window && targets.length) {
      scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      }, { threshold: 0.14 });
      targets.forEach((el) => scrollObserver.observe(el));
    } else {
      targets.forEach((el) => el.classList.add('in-view'));
    }
    applyScrollFrame();
  }

  window.addEventListener('scroll', onScrollTick, { passive: true });

  // ---------- Wire Global Controls ----------
  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.onclick = () => setView(btn.dataset.view);
  });
  document.getElementById('btn-plate-calc').onclick = openPlateCalc;
  document.getElementById('modal-backdrop').onclick = (e) => {
    if (e.target.id === 'modal-backdrop') closeModal();
  };
  document.getElementById('rest-minus').onclick = () => { restTimer.remaining = Math.max(0, restTimer.remaining - 15); updateRestUI(); };
  document.getElementById('rest-plus').onclick = () => { restTimer.remaining += 15; updateRestUI(); };
  document.getElementById('rest-toggle').onclick = () => { restTimer.running = !restTimer.running; updateRestUI(); };
  document.getElementById('rest-close').onclick = () => {
    restTimer.remaining = 0;
    restTimer.running = false;
    clearInterval(restTimer.interval);
    updateRestUI();
  };

  // ---------- Cloud Sync Integration ----------
  function cloudCall(method, arg) {
    const cloud = window.RevoCloud;
    if (!cloud || typeof cloud[method] !== 'function') return;
    const st = cloud.getStatus();
    if (!st.user) return;
    cloud[method](arg);
  }

  function getCloudBadge() {
    if (!window.RevoCloud) return 'LOCAL';
    const st = window.RevoCloud.getStatus();
    if (!st.configured) return 'SETUP';
    if (st.status === 'syncing') return 'SYNCING';
    if (st.status === 'synced') return 'SYNCED';
    if (st.status === 'error') return 'ERROR';
    return 'OFFLINE';
  }

  function renderCloudCardBody() {
    if (!window.RevoCloud) return '<div class="muted tiny">Cloud adapter not loaded.</div>';
    const st = window.RevoCloud.getStatus();

    if (!st.configured) {
      return `
        <div class="muted tiny" style="margin-bottom:10px;">
          Paste your free Firebase Web App config into <strong>firebase-config.js</strong> (see <strong>FIREBASE_SETUP.md</strong>) to enable automatic Google sign-in &amp; phone ↔ laptop sync.
        </div>
        <div class="note-box">Until then, everything still works offline and saves in this browser.</div>
      `;
    }

    if (!st.user) {
      return `
        <div class="muted tiny" style="margin-bottom:12px;">
          Sign in with Google to sync your workouts, PRs, templates, and machine notes across your phone and laptop.
        </div>
        <button class="lo-amber-btn" id="btn-cloud-signin" style="min-height:40px;font-size:11px;">Sign in with Google →</button>
        ${st.error ? `<div class="muted tiny" style="margin-top:8px;color:#ff9c92;">${esc(st.error)}</div>` : ''}
      `;
    }

    const lastText = st.lastSyncedAt
      ? `Last synced ${new Date(st.lastSyncedAt).toLocaleTimeString('en-AU', { hour: '2-digit', minute: '2-digit' })}`
      : 'Connected';

    return `
      <div class="muted tiny mono" style="margin-bottom:12px;">
        Signed in as <strong style="color:var(--obsidian-ink);">${esc(st.user.email || st.user.name)}</strong> · ${esc(lastText)}
      </div>
      <div class="row">
        <button class="lo-amber-btn" id="btn-cloud-sync" style="min-height:36px;padding:0 16px;font-size:11px;">↻ Sync Now</button>
        <button class="btn ghost sm" id="btn-cloud-push">↑ Push Local</button>
        <button class="btn danger sm" id="btn-cloud-signout">Sign Out</button>
      </div>
      ${st.error ? `<div class="muted tiny" style="margin-top:8px;color:#ff9c92;">${esc(st.error)}</div>` : ''}
    `;
  }

  function wireCloudButtons() {
    const cloud = window.RevoCloud;
    if (!cloud) return;
    const btnIn = document.getElementById('btn-cloud-signin');
    const btnOut = document.getElementById('btn-cloud-signout');
    const btnSync = document.getElementById('btn-cloud-sync');
    const btnPush = document.getElementById('btn-cloud-push');

    if (btnIn) btnIn.onclick = async () => {
      try {
        await cloud.signIn();
      } catch (e) {
        toast('Sign-in failed — check message below');
        render();
      }
    };
    if (btnOut) btnOut.onclick = async () => {
      await cloud.signOut();
      toast('Signed out');
    };
    if (btnSync) btnSync.onclick = async () => {
      await syncFromCloud();
      toast('Synced with Firebase');
    };
    if (btnPush) btnPush.onclick = async () => {
      try {
        await cloud.pushAll(state);
        toast('Uploaded local data to Firebase');
      } catch (e) {
        toast('Upload failed');
      }
    };
  }

  async function syncFromCloud() {
    if (!window.RevoCloud) return;
    try {
      const remote = await window.RevoCloud.pullAll();
      if (!remote) return;

      // Merge workouts by id (preserving any unsynced local ones)
      const byId = new Map();
      (remote.workouts || []).forEach((w) => byId.set(w.id, w));
      const localOnlyWorkouts = [];
      (state.history || []).forEach((w) => {
        if (!byId.has(w.id)) {
          byId.set(w.id, w);
          localOnlyWorkouts.push(w);
        }
      });
      state.history = Array.from(byId.values()).sort((a, b) => (b.date || '').localeCompare(a.date || ''));

      // Merge templates by id
      const tplMap = new Map();
      (state.templates || []).forEach((t) => tplMap.set(t.id, t));
      (remote.templates || []).forEach((t) => tplMap.set(t.id, t));
      state.templates = Array.from(tplMap.values());

      // Gym customizations (remote wins, except upgraded custom machines drop their old IRL photo so 3D wireframe shows)
      let strippedCloudPhoto = false;
      if (remote.gym && Array.isArray(remote.gym.equipment) && remote.gym.equipment.length) {
        const upgradedIds = new Set(['custom_1798795451840', 'custom_1798794696806', 'custom_1798713716143']);
        state.equipment = remote.gym.equipment.map((eq) => {
          if (upgradedIds.has(eq.id) && eq.image) {
            strippedCloudPhoto = true;
            const copy = { ...eq };
            delete copy.image;
            return copy;
          }
          return eq;
        });
      }

      // Preferences
      if (remote.appState && remote.appState.gen) {
        state.gen = { ...state.gen, ...remote.appState.gen };
      }

      saveState();

      // Write cleaned equipment back to Firestore so old base64 images don't keep coming back
      if (strippedCloudPhoto) {
        window.RevoCloud.saveGym(state.equipment);
      }

      // Upload any workouts that only existed locally on this device
      for (const w of localOnlyWorkouts) {
        window.RevoCloud.saveWorkout(w);
      }

      // If cloud had no gym settings yet, seed it with local state
      if (!remote.gym) {
        window.RevoCloud.saveGym(state.equipment);
      }

      render();
    } catch (e) {
      // Keep working offline cleanly
    }
  }

  function updateSidebarSyncPill(st) {
    const label = document.getElementById('sync-label');
    const sub = document.getElementById('sync-sub');
    const dot = document.getElementById('sync-dot');
    if (!label || !dot) return;

    if (!st.configured) {
      label.textContent = 'Local';
      if (sub) sub.textContent = 'Add keys in firebase-config.js to turn on Google sync.';
      dot.style.background = '#E88D14';
    } else if (st.user) {
      label.textContent = st.status === 'syncing' ? 'Syncing' : (st.status === 'error' ? 'Error' : 'Synced');
      if (sub) sub.textContent = st.user.email || st.user.name || 'Signed in';
      dot.style.background = st.status === 'error' ? '#E53928' : '#2D6A4F';
    } else {
      label.textContent = 'Sign in';
      if (sub) sub.textContent = 'Sign in under History to sync phone & laptop.';
      dot.style.background = '#6C6D70';
    }
  }

  // Register Service Worker for offline PWA support
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  if (window.RevoCloud) {
    window.RevoCloud.init({
      onStatusChange: (st) => {
        updateSidebarSyncPill(st);
        if (state.view === 'history') {
          const badge = document.getElementById('cloud-badge');
          if (badge) badge.textContent = getCloudBadge();
        }
      },
      onSignIn: async () => {
        await syncFromCloud();
        toast('Synced with Firebase');
      },
    });
  }

  render();
})();
