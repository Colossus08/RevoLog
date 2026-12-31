/* RevoLog × Light Origins — Anatomical Muscle Highlight Diagram (Front & Back)
 * Pure inline SVG so every exercise dynamically highlights the exact muscle group
 * with zero external image requests and 100% offline PWA support.
 */
(function () {
  'use strict';

  const MUSCLE_META = {
    chest: { label: 'Chest', view: 'Anterior', secondary: ['shoulders', 'triceps'] },
    shoulders: { label: 'Shoulders', view: 'Anterior / Posterior', secondary: ['triceps'] },
    triceps: { label: 'Triceps', view: 'Posterior', secondary: ['chest'] },
    back: { label: 'Back / Lats', view: 'Posterior', secondary: ['biceps', 'shoulders'] },
    biceps: { label: 'Biceps', view: 'Anterior', secondary: ['back'] },
    quads: { label: 'Quads', view: 'Anterior', secondary: ['glutes'] },
    hamstrings: { label: 'Hamstrings', view: 'Posterior', secondary: ['glutes'] },
    glutes: { label: 'Glutes', view: 'Posterior', secondary: ['hamstrings'] },
    calves: { label: 'Calves', view: 'Posterior', secondary: [] },
    core: { label: 'Core / Abs', view: 'Anterior', secondary: [] },
    conditioning: { label: 'Full Body / Conditioning', view: 'Anterior / Posterior', secondary: ['quads', 'glutes', 'shoulders', 'core'] },
  };

  function fillFor(group, primary, secondary) {
    if (primary === 'conditioning') {
      if (['quads', 'glutes', 'calves', 'core'].includes(group)) return '#E53928';
      return '#E88D14';
    }
    if (group === primary) return '#E53928';
    if (secondary.includes(group)) return 'rgba(232, 141, 20, 0.52)';
    return 'rgba(227, 226, 224, 0.08)';
  }

  function strokeFor(group, primary, secondary) {
    if (primary === 'conditioning') return 'rgba(255, 190, 175, 0.7)';
    if (group === primary) return '#ff9c92';
    if (secondary.includes(group)) return 'rgba(232, 141, 20, 0.8)';
    return 'rgba(227, 226, 224, 0.25)';
  }

  function renderDiagram(muscleKey) {
    const key = MUSCLE_META[muscleKey] ? muscleKey : 'chest';
    const meta = MUSCLE_META[key];
    const sec = meta.secondary || [];
    const f = (g) => fillFor(g, key, sec);
    const s = (g) => strokeFor(g, key, sec);

    return `
      <div class="lo-muscle-panel">
        <div class="lo-muscle-svgs" role="img" aria-label="Highlighted muscles: ${meta.label}">
          <!-- ANTERIOR (FRONT) -->
          <div class="lo-body-col">
            <svg viewBox="0 0 120 230" class="lo-body-svg" fill="none">
              <!-- Head & Neck -->
              <circle cx="60" cy="20" r="11" fill="rgba(227,226,224,0.08)" stroke="rgba(227,226,224,0.38)" stroke-width="1.2"/>
              <rect x="54" y="31" width="12" height="9" rx="2" fill="rgba(227,226,224,0.06)" stroke="rgba(227,226,224,0.28)" stroke-width="1"/>
              <!-- Torso outline -->
              <path d="M36 44 L84 44 L78 108 L42 108 Z" fill="rgba(227,226,224,0.04)" stroke="rgba(227,226,224,0.28)" stroke-width="1.1"/>
              <!-- Shoulders (Front Delts) -->
              <ellipse cx="32" cy="52" rx="9" ry="11" fill="${f('shoulders')}" stroke="${s('shoulders')}" stroke-width="1.2"/>
              <ellipse cx="88" cy="52" rx="9" ry="11" fill="${f('shoulders')}" stroke="${s('shoulders')}" stroke-width="1.2"/>
              <!-- Chest (Pecs) -->
              <path d="M40 46 L59 46 L58 68 Q48 72 39 65 Z" fill="${f('chest')}" stroke="${s('chest')}" stroke-width="1.2"/>
              <path d="M80 46 L61 46 L62 68 Q72 72 81 65 Z" fill="${f('chest')}" stroke="${s('chest')}" stroke-width="1.2"/>
              <!-- Core / Abs -->
              <rect x="47" y="72" width="11.5" height="10" rx="2" fill="${f('core')}" stroke="${s('core')}" stroke-width="1"/>
              <rect x="61.5" y="72" width="11.5" height="10" rx="2" fill="${f('core')}" stroke="${s('core')}" stroke-width="1"/>
              <rect x="48" y="84" width="10.5" height="10" rx="2" fill="${f('core')}" stroke="${s('core')}" stroke-width="1"/>
              <rect x="61.5" y="84" width="10.5" height="10" rx="2" fill="${f('core')}" stroke="${s('core')}" stroke-width="1"/>
              <rect x="49" y="96" width="9.5" height="10" rx="2" fill="${f('core')}" stroke="${s('core')}" stroke-width="1"/>
              <rect x="61.5" y="96" width="9.5" height="10" rx="2" fill="${f('core')}" stroke="${s('core')}" stroke-width="1"/>
              <!-- Arms (Biceps) -->
              <path d="M24 62 Q19 78 22 93 L30 92 Q32 76 34 62 Z" fill="${f('biceps')}" stroke="${s('biceps')}" stroke-width="1.1"/>
              <path d="M96 62 Q101 78 98 93 L90 92 Q88 76 86 62 Z" fill="${f('biceps')}" stroke="${s('biceps')}" stroke-width="1.1"/>
              <!-- Forearms -->
              <path d="M21 95 L16 128 L24 128 L30 95 Z" fill="rgba(227,226,224,0.06)" stroke="rgba(227,226,224,0.28)" stroke-width="1"/>
              <path d="M99 95 L104 128 L96 128 L90 95 Z" fill="rgba(227,226,224,0.06)" stroke="rgba(227,226,224,0.28)" stroke-width="1"/>
              <!-- Pelvis -->
              <path d="M42 109 L78 109 L72 124 L48 124 Z" fill="rgba(227,226,224,0.05)" stroke="rgba(227,226,224,0.24)" stroke-width="1"/>
              <!-- Quads -->
              <path d="M41 122 L57 124 L54 168 L41 168 Q37 145 41 122 Z" fill="${f('quads')}" stroke="${s('quads')}" stroke-width="1.2"/>
              <path d="M79 122 L63 124 L66 168 L79 168 Q83 145 79 122 Z" fill="${f('quads')}" stroke="${s('quads')}" stroke-width="1.2"/>
              <!-- Knees -->
              <circle cx="47" cy="173" r="4" fill="rgba(227,226,224,0.06)" stroke="rgba(227,226,224,0.26)" stroke-width="1"/>
              <circle cx="73" cy="173" r="4" fill="rgba(227,226,224,0.06)" stroke="rgba(227,226,224,0.26)" stroke-width="1"/>
              <!-- Lower Legs / Calves (side hint) -->
              <path d="M42 179 L52 179 L50 214 L43 214 Q39 196 42 179 Z" fill="rgba(227,226,224,0.06)" stroke="rgba(227,226,224,0.28)" stroke-width="1"/>
              <path d="M78 179 L68 179 L70 214 L77 214 Q81 196 78 179 Z" fill="rgba(227,226,224,0.06)" stroke="rgba(227,226,224,0.28)" stroke-width="1"/>
            </svg>
            <span class="lo-body-lbl">Front</span>
          </div>

          <!-- POSTERIOR (BACK) -->
          <div class="lo-body-col">
            <svg viewBox="0 0 120 230" class="lo-body-svg" fill="none">
              <!-- Head & Neck -->
              <circle cx="60" cy="20" r="11" fill="rgba(227,226,224,0.08)" stroke="rgba(227,226,224,0.38)" stroke-width="1.2"/>
              <rect x="54" y="31" width="12" height="9" rx="2" fill="rgba(227,226,224,0.06)" stroke="rgba(227,226,224,0.28)" stroke-width="1"/>
              <!-- Rear Delts -->
              <ellipse cx="32" cy="52" rx="9" ry="11" fill="${f('shoulders')}" stroke="${s('shoulders')}" stroke-width="1.2"/>
              <ellipse cx="88" cy="52" rx="9" ry="11" fill="${f('shoulders')}" stroke="${s('shoulders')}" stroke-width="1.2"/>
              <!-- Upper Back & Lats -->
              <path d="M40 44 L80 44 L78 72 L60 104 L42 72 Z" fill="${f('back')}" stroke="${s('back')}" stroke-width="1.2"/>
              <line x1="60" y1="44" x2="60" y2="104" stroke="rgba(30,30,30,0.45)" stroke-width="1.2"/>
              <!-- Lower Back -->
              <path d="M44 78 L58 104 L45 108 Z" fill="${f('back')}" stroke="${s('back')}" stroke-width="0.9"/>
              <path d="M76 78 L62 104 L75 108 Z" fill="${f('back')}" stroke="${s('back')}" stroke-width="0.9"/>
              <!-- Triceps -->
              <path d="M24 62 Q19 78 22 93 L30 92 Q32 76 34 62 Z" fill="${f('triceps')}" stroke="${s('triceps')}" stroke-width="1.2"/>
              <path d="M96 62 Q101 78 98 93 L90 92 Q88 76 86 62 Z" fill="${f('triceps')}" stroke="${s('triceps')}" stroke-width="1.2"/>
              <!-- Forearms -->
              <path d="M21 95 L16 128 L24 128 L30 95 Z" fill="rgba(227,226,224,0.06)" stroke="rgba(227,226,224,0.28)" stroke-width="1"/>
              <path d="M99 95 L104 128 L96 128 L90 95 Z" fill="rgba(227,226,224,0.06)" stroke="rgba(227,226,224,0.28)" stroke-width="1"/>
              <!-- Glutes -->
              <path d="M41 108 L59 108 L58 131 Q47 134 39 125 Z" fill="${f('glutes')}" stroke="${s('glutes')}" stroke-width="1.2"/>
              <path d="M79 108 L61 108 L62 131 Q73 134 81 125 Z" fill="${f('glutes')}" stroke="${s('glutes')}" stroke-width="1.2"/>
              <!-- Hamstrings -->
              <path d="M41 131 L57 133 L54 170 L41 170 Q37 150 41 131 Z" fill="${f('hamstrings')}" stroke="${s('hamstrings')}" stroke-width="1.2"/>
              <path d="M79 131 L63 133 L66 170 L79 170 Q83 150 79 131 Z" fill="${f('hamstrings')}" stroke="${s('hamstrings')}" stroke-width="1.2"/>
              <!-- Calves -->
              <path d="M42 178 Q37 194 43 214 L50 214 Q54 195 52 178 Z" fill="${f('calves')}" stroke="${s('calves')}" stroke-width="1.2"/>
              <path d="M78 178 Q83 194 77 214 L70 214 Q66 195 68 178 Z" fill="${f('calves')}" stroke="${s('calves')}" stroke-width="1.2"/>
            </svg>
            <span class="lo-body-lbl">Back</span>
          </div>
        </div>

        <div class="lo-muscle-legend">
          <span class="lo-muscle-target">${meta.label}</span>
          <div class="lo-muscle-keys">
            <span><i style="background:#E53928"></i>Primary</span>
            <span><i style="background:rgba(232,141,20,0.85)"></i>Secondary</span>
          </div>
        </div>
      </div>
    `;
  }

  function mapEquipToMuscle(equipId) {
    const id = String(equipId || '');
    if (id.includes('chest') || id.includes('pec-fly') || id.includes('bench') || id.includes('dumbbells')) return 'chest';
    if (id.includes('shoulder')) return 'shoulders';
    if (id.includes('bicep') || id.includes('fixed-barbell')) return 'biceps';
    if (id.includes('dip') || id.includes('lat-pulldown') || id.includes('front-pulldown') || id.includes('row')) return 'back';
    if (id.includes('leg-press') || id.includes('v-squat') || id.includes('squat-rack') || id.includes('smith') || id.includes('leg-ext')) return 'quads';
    if (id.includes('leg-curl')) return 'hamstrings';
    if (id.includes('hip-thrust') || id.includes('abductor')) return 'glutes';
    if (id.includes('calf')) return 'calves';
    if (id.includes('cable')) return 'triceps';
    if (id.includes('reformer')) return 'core';
    return 'conditioning';
  }

  window.RevoMuscles = { renderDiagram, mapEquipToMuscle };
})();
