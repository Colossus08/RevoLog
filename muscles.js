/* RevoLog × Light Origins — Granular Exercise-Specific Muscle Diagram (Front & Back)
 * Reads directly from exercise.anatomy ({ primary, secondary, stabilisers })
 * and window.REVO_ANATOMY. Zero category-level guessing; safe neutral fallback.
 */
(function () {
  'use strict';

  const REG = () => window.REVO_ANATOMY || { has: () => false, labelOf: (id) => id };

  function roleOf(regionIds, anat) {
    const ids = Array.isArray(regionIds) ? regionIds : [regionIds];
    if (ids.some((id) => anat.primary.includes(id))) return 'primary';
    if (ids.some((id) => anat.secondary.includes(id))) return 'secondary';
    if (ids.some((id) => anat.stabilisers.includes(id))) return 'stabiliser';
    return 'none';
  }

  function styleFor(regionIds, anat) {
    const role = roleOf(regionIds, anat);
    if (role === 'primary') {
      return 'fill="#E53928" stroke="#ff9c92" stroke-width="1.25"';
    }
    if (role === 'secondary') {
      return 'fill="rgba(232,141,20,0.68)" stroke="rgba(255,205,120,0.85)" stroke-width="1.15"';
    }
    if (role === 'stabiliser') {
      return 'fill="rgba(142,155,170,0.28)" stroke="rgba(227,226,224,0.62)" stroke-width="1" stroke-dasharray="2 2"';
    }
    return 'fill="rgba(227,226,224,0.06)" stroke="rgba(227,226,224,0.24)" stroke-width="0.95"';
  }

  function normaliseAnatomy(exOrAnat) {
    if (!exOrAnat) return null;
    const raw = exOrAnat.anatomy ? exOrAnat.anatomy : (exOrAnat.primary ? exOrAnat : null);
    if (!raw || !Array.isArray(raw.primary)) return null;
    const reg = REG();
    const clean = (arr) => (Array.isArray(arr) ? arr.filter((id) => reg.has(id)) : []);
    return {
      primary: clean(raw.primary),
      secondary: clean(raw.secondary),
      stabilisers: clean(raw.stabilisers),
    };
  }

  function renderDiagram(exOrAnat) {
    const anat = normaliseAnatomy(exOrAnat);
    const reg = REG();

    // Safe neutral state when anatomy data is missing or invalid
    if (!anat || !anat.primary.length) {
      return `
        <div class="lo-muscle-panel">
          <div class="muted tiny mono" style="padding:20px 10px;text-align:center;">
            No verified anatomy mapping available.
          </div>
        </div>`;
    }

    const st = (ids) => styleFor(ids, anat);
    const primaryNames = anat.primary.map((id) => reg.labelOf(id));
    const secondaryNames = anat.secondary.map((id) => reg.labelOf(id));
    const stabNames = anat.stabilisers.map((id) => reg.labelOf(id));
    const aria = `Primary: ${primaryNames.join(', ')}${secondaryNames.length ? '. Secondary: ' + secondaryNames.join(', ') : ''}`;

    return `
      <div class="lo-muscle-panel">
        <div class="lo-muscle-svgs" role="img" aria-label="${aria}">
          <!-- ANTERIOR (FRONT) -->
          <div class="lo-body-col">
            <svg viewBox="0 0 124 236" class="lo-body-svg" fill="none">
              <!-- Head & Neck -->
              <circle cx="62" cy="19" r="10.5" fill="rgba(227,226,224,0.06)" stroke="rgba(227,226,224,0.34)" stroke-width="1.1"/>
              <rect x="56" y="30" width="12" height="9" rx="2" fill="rgba(227,226,224,0.05)" stroke="rgba(227,226,224,0.26)" stroke-width="0.9"/>
              <!-- Upper Traps hint -->
              <path d="M46 39 L56 35 L55 44 L38 45 Z" ${st('upper_trapezius')}/>
              <path d="M78 39 L68 35 L69 44 L86 45 Z" ${st('upper_trapezius')}/>
              <!-- Shoulders: Lateral & Anterior Delts -->
              <path d="M23 50 Q26 43 34 45 L33 61 Q23 60 23 50 Z" ${st('lateral_deltoid')}/>
              <path d="M101 50 Q98 43 90 45 L91 61 Q101 60 101 50 Z" ${st('lateral_deltoid')}/>
              <ellipse cx="36" cy="53" rx="6.2" ry="8.5" ${st('anterior_deltoid')}/>
              <ellipse cx="88" cy="53" rx="6.2" ry="8.5" ${st('anterior_deltoid')}/>
              <!-- Chest: Clavicular (Upper) -->
              <path d="M42 45 L61 45 L61 54 L41 53 Z" ${st('upper_chest')}/>
              <path d="M82 45 L63 45 L63 54 L83 53 Z" ${st('upper_chest')}/>
              <!-- Chest: Sternocostal (Mid/Lower) -->
              <path d="M41 55 L61 56 L60 69 Q49 72 40 65 Z" ${st('lower_chest')}/>
              <path d="M83 55 L63 56 L64 69 Q75 72 84 65 Z" ${st('lower_chest')}/>
              <!-- Serratus Anterior -->
              <path d="M39 69 L45 73 L44 86 L39 81 Z" ${st('serratus_anterior')}/>
              <path d="M85 69 L79 73 L80 86 L85 81 Z" ${st('serratus_anterior')}/>
              <!-- Core / Rectus Abdominis -->
              <rect x="49" y="72" width="12" height="10" rx="2" ${st(['rectus_abdominis', 'core'])}/>
              <rect x="63" y="72" width="12" height="10" rx="2" ${st(['rectus_abdominis', 'core'])}/>
              <rect x="50" y="84" width="11" height="10" rx="2" ${st(['rectus_abdominis', 'core'])}/>
              <rect x="63" y="84" width="11" height="10" rx="2" ${st(['rectus_abdominis', 'core'])}/>
              <rect x="51" y="96" width="10" height="10" rx="2" ${st(['rectus_abdominis', 'core'])}/>
              <rect x="63" y="96" width="10" height="10" rx="2" ${st(['rectus_abdominis', 'core'])}/>
              <!-- Obliques -->
              <path d="M41 79 L48 80 L49 107 L42 103 Z" ${st(['obliques', 'core'])}/>
              <path d="M83 79 L76 80 L75 107 L82 103 Z" ${st(['obliques', 'core'])}/>
              <!-- Biceps & Brachialis -->
              <path d="M25 63 Q21 76 23 89 L31 89 Q33 76 34 63 Z" ${st('biceps_brachii')}/>
              <path d="M99 63 Q103 76 101 89 L93 89 Q91 76 90 63 Z" ${st('biceps_brachii')}/>
              <rect x="23" y="89" width="8.5" height="8" rx="2" ${st('brachialis')}/>
              <rect x="92.5" y="89" width="8.5" height="8" rx="2" ${st('brachialis')}/>
              <!-- Forearms / Brachioradialis -->
              <path d="M22 97 L17 128 L25 128 L31 97 Z" ${st('brachioradialis')}/>
              <path d="M102 97 L107 128 L99 128 L93 97 Z" ${st('brachioradialis')}/>
              <!-- Hip Flexors & TFL -->
              <path d="M45 109 L60 112 L57 122 L44 120 Z" ${st('hip_flexors')}/>
              <path d="M79 109 L64 112 L67 122 L80 120 Z" ${st('hip_flexors')}/>
              <path d="M39 114 L44 116 L43 130 L38 128 Z" ${st('tfl')}/>
              <path d="M85 114 L80 116 L81 130 L86 128 Z" ${st('tfl')}/>
              <!-- Adductors (inner thigh) -->
              <path d="M56 124 L61 124 L59 158 L53 154 Z" ${st('adductors')}/>
              <path d="M68 124 L63 124 L65 158 L71 154 Z" ${st('adductors')}/>
              <!-- Quads: Vastus Lateralis, Rectus Femoris, Vastus Medialis -->
              <path d="M39 126 L45 125 L44 166 L39 162 Q36 144 39 126 Z" ${st('vastus_lateralis')}/>
              <path d="M85 126 L79 125 L80 166 L85 162 Q88 144 85 126 Z" ${st('vastus_lateralis')}/>
              <path d="M46 124 L54 124 L52 164 L45 164 Z" ${st('rectus_femoris')}/>
              <path d="M78 124 L70 124 L72 164 L79 164 Z" ${st('rectus_femoris')}/>
              <path d="M53 148 L59 152 L56 170 L50 168 Z" ${st('vastus_medialis')}/>
              <path d="M71 148 L65 152 L68 170 L74 168 Z" ${st('vastus_medialis')}/>
              <!-- Knees & Lower Legs -->
              <circle cx="48" cy="175" r="3.8" fill="rgba(227,226,224,0.05)" stroke="rgba(227,226,224,0.25)" stroke-width="0.9"/>
              <circle cx="76" cy="175" r="3.8" fill="rgba(227,226,224,0.05)" stroke="rgba(227,226,224,0.25)" stroke-width="0.9"/>
              <path d="M43 181 L53 181 L51 217 L44 217 Q40 198 43 181 Z" fill="rgba(227,226,224,0.05)" stroke="rgba(227,226,224,0.24)" stroke-width="0.9"/>
              <path d="M81 181 L71 181 L73 217 L80 217 Q84 198 81 181 Z" fill="rgba(227,226,224,0.05)" stroke="rgba(227,226,224,0.24)" stroke-width="0.9"/>
            </svg>
            <span class="lo-body-lbl">Front</span>
          </div>

          <!-- POSTERIOR (BACK) -->
          <div class="lo-body-col">
            <svg viewBox="0 0 124 236" class="lo-body-svg" fill="none">
              <!-- Head & Neck -->
              <circle cx="62" cy="19" r="10.5" fill="rgba(227,226,224,0.06)" stroke="rgba(227,226,224,0.34)" stroke-width="1.1"/>
              <rect x="56" y="30" width="12" height="9" rx="2" fill="rgba(227,226,224,0.05)" stroke="rgba(227,226,224,0.26)" stroke-width="0.9"/>
              <!-- Upper, Middle & Lower Trapezius -->
              <path d="M56 34 L68 34 L82 47 L42 47 Z" ${st('upper_trapezius')}/>
              <path d="M46 47 L78 47 L72 62 L52 62 Z" ${st(['middle_trapezius', 'rhomboids'])}/>
              <path d="M52 62 L72 62 L62 82 Z" ${st('lower_trapezius')}/>
              <!-- Lateral & Posterior Delts + Rotator Cuff -->
              <path d="M23 50 Q26 43 34 45 L33 61 Q23 60 23 50 Z" ${st('lateral_deltoid')}/>
              <path d="M101 50 Q98 43 90 45 L91 61 Q101 60 101 50 Z" ${st('lateral_deltoid')}/>
              <ellipse cx="36" cy="53" rx="6.2" ry="8.5" ${st('posterior_deltoid')}/>
              <ellipse cx="88" cy="53" rx="6.2" ry="8.5" ${st('posterior_deltoid')}/>
              <path d="M41 53 L49 55 L46 65 L39 62 Z" ${st(['rotator_cuff', 'supraspinatus'])}/>
              <path d="M83 53 L75 55 L78 65 L85 62 Z" ${st(['rotator_cuff', 'supraspinatus'])}/>
              <!-- Teres Major -->
              <path d="M39 62 L46 65 L45 72 L37 69 Z" ${st('teres_major')}/>
              <path d="M85 62 L78 65 L79 72 L87 69 Z" ${st('teres_major')}/>
              <!-- Latissimus Dorsi -->
              <path d="M37 69 L51 67 L58 98 L44 96 Q38 82 37 69 Z" ${st('latissimus_dorsi')}/>
              <path d="M87 69 L73 67 L66 98 L80 96 Q86 82 87 69 Z" ${st('latissimus_dorsi')}/>
              <!-- Spinal Erectors -->
              <rect x="55" y="79" width="6.2" height="29" rx="2" ${st(['erector_spinae', 'core'])}/>
              <rect x="62.8" y="79" width="6.2" height="29" rx="2" ${st(['erector_spinae', 'core'])}/>
              <!-- Triceps (Long Head inner + main heads) -->
              <path d="M23 63 Q19 78 22 93 L28 93 L29 63 Z" ${st('triceps_brachii')}/>
              <path d="M29 63 L33 63 L32 91 L28 91 Z" ${st(['triceps_long_head', 'triceps_brachii'])}/>
              <path d="M101 63 Q105 78 102 93 L96 93 L95 63 Z" ${st('triceps_brachii')}/>
              <path d="M95 63 L91 63 L92 91 L96 91 Z" ${st(['triceps_long_head', 'triceps_brachii'])}/>
              <!-- Anconeus / Forearms -->
              <path d="M22 96 L17 128 L25 128 L31 96 Z" ${st('anconeus')}/>
              <path d="M102 96 L107 128 L99 128 L93 96 Z" ${st('anconeus')}/>
              <!-- Gluteus Medius / Minimus (upper lateral hip) -->
              <path d="M40 107 L51 109 L49 117 L39 116 Z" ${st('gluteus_medius')}/>
              <path d="M84 107 L73 109 L75 117 L85 116 Z" ${st('gluteus_medius')}/>
              <!-- Gluteus Maximus -->
              <path d="M41 116 L61 113 L60 133 Q47 137 39 127 Z" ${st('gluteus_maximus')}/>
              <path d="M83 116 L63 113 L64 133 Q77 137 85 127 Z" ${st('gluteus_maximus')}/>
              <!-- Hamstrings -->
              <path d="M41 133 L59 135 L56 172 L42 172 Q37 152 41 133 Z" ${st('hamstrings')}/>
              <path d="M83 133 L65 135 L68 172 L82 172 Q87 152 83 133 Z" ${st('hamstrings')}/>
              <!-- Calves: Gastrocnemius (upper) & Soleus (lower) -->
              <path d="M42 179 Q38 190 43 200 L52 200 Q55 190 52 179 Z" ${st('gastrocnemius')}/>
              <path d="M82 179 Q86 190 81 200 L72 200 Q69 190 72 179 Z" ${st('gastrocnemius')}/>
              <path d="M43 200 L52 200 L50 218 L44 218 Z" ${st('soleus')}/>
              <path d="M81 200 L72 200 L74 218 L80 218 Z" ${st('soleus')}/>
            </svg>
            <span class="lo-body-lbl">Back</span>
          </div>
        </div>

        <div class="lo-muscle-legend">
          <div class="lo-muscle-keys">
            <span><i style="background:#E53928"></i>Primary</span>
            <span><i style="background:rgba(232,141,20,0.85)"></i>Secondary</span>
            <span><i style="background:rgba(142,155,170,0.45);border:1px dashed rgba(227,226,224,0.75)"></i>Stabiliser</span>
          </div>
          <div class="lo-muscle-chips">
            ${primaryNames.map((n) => `<span class="lo-mchip primary">${n}</span>`).join('')}
            ${secondaryNames.slice(0, 3).map((n) => `<span class="lo-mchip secondary">${n}</span>`).join('')}
            ${stabNames.slice(0, 2).map((n) => `<span class="lo-mchip stab">${n}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function mapEquipToAnatomy(equipId) {
    const id = String(equipId || '');
    if (id.includes('incline-chest')) return { primary: ['upper_chest'], secondary: ['anterior_deltoid', 'triceps_brachii'], stabilisers: ['core'] };
    if (id.includes('chest')) return { primary: ['lower_chest', 'upper_chest'], secondary: ['anterior_deltoid', 'triceps_brachii'], stabilisers: ['core'] };
    if (id.includes('pec-fly')) return { primary: ['lower_chest', 'upper_chest'], secondary: ['anterior_deltoid'], stabilisers: ['core'] };
    if (id.includes('lateral-raise')) return { primary: ['lateral_deltoid'], secondary: ['supraspinatus', 'anterior_deltoid'], stabilisers: ['upper_trapezius', 'core'] };
    if (id.includes('shoulder')) return { primary: ['anterior_deltoid', 'lateral_deltoid'], secondary: ['triceps_brachii'], stabilisers: ['upper_trapezius', 'core'] };
    if (id === 'custom_1798795451840' || id.includes('bicep')) return { primary: ['biceps_brachii'], secondary: ['brachialis', 'brachioradialis'], stabilisers: ['core'] };
    if (id === 'custom_1798794696806') return { primary: ['lower_chest', 'upper_chest'], secondary: ['anterior_deltoid', 'triceps_brachii'], stabilisers: ['core'] };
    if (id === 'custom_1798713716143') return { primary: ['gastrocnemius'], secondary: ['soleus'], stabilisers: ['core'] };
    if (id.includes('fixed-barbell')) return { primary: ['biceps_brachii', 'triceps_brachii'], secondary: ['brachialis', 'brachioradialis'], stabilisers: ['core'] };
    if (id.includes('dip-pullup')) return { primary: ['latissimus_dorsi', 'triceps_brachii'], secondary: ['biceps_brachii', 'lower_chest'], stabilisers: ['core'] };
    if (id.includes('lat-pulldown') || id.includes('front-pulldown')) return { primary: ['latissimus_dorsi'], secondary: ['teres_major', 'biceps_brachii'], stabilisers: ['lower_trapezius', 'core'] };
    if (id.includes('row')) return { primary: ['latissimus_dorsi', 'middle_trapezius', 'rhomboids'], secondary: ['posterior_deltoid', 'biceps_brachii'], stabilisers: ['erector_spinae', 'core'] };
    if (id.includes('leg-press') || id.includes('v-squat') || id.includes('squat-rack') || id.includes('smith')) return { primary: ['rectus_femoris', 'vastus_lateralis', 'vastus_medialis', 'gluteus_maximus'], secondary: ['adductors'], stabilisers: ['core'] };
    if (id.includes('leg-ext')) return { primary: ['rectus_femoris', 'vastus_lateralis', 'vastus_medialis'], secondary: [], stabilisers: ['core'] };
    if (id.includes('leg-curl')) return { primary: ['hamstrings'], secondary: ['gastrocnemius'], stabilisers: ['core'] };
    if (id.includes('hip-thrust')) return { primary: ['gluteus_maximus'], secondary: ['hamstrings', 'adductors'], stabilisers: ['core'] };
    if (id.includes('abductor')) return { primary: ['gluteus_medius'], secondary: ['tfl', 'gluteus_maximus'], stabilisers: ['core'] };
    if (id.includes('calf')) return { primary: ['gastrocnemius', 'soleus'], secondary: [], stabilisers: ['core'] };
    if (id.includes('bench') || id.includes('dumbbells')) return { primary: ['lower_chest', 'upper_chest'], secondary: ['anterior_deltoid', 'triceps_brachii'], stabilisers: ['core'] };
    if (id.includes('cable')) return { primary: ['latissimus_dorsi', 'triceps_brachii', 'lower_chest'], secondary: ['anterior_deltoid', 'posterior_deltoid'], stabilisers: ['core'] };
    if (id.includes('sled')) return { primary: ['rectus_femoris', 'vastus_lateralis', 'gluteus_maximus'], secondary: ['gastrocnemius', 'soleus'], stabilisers: ['core'] };
    if (id.includes('ropes')) return { primary: ['anterior_deltoid', 'lateral_deltoid', 'core'], secondary: ['biceps_brachii', 'brachioradialis'], stabilisers: ['erector_spinae'] };
    if (id.includes('treadmill') || id.includes('stair') || id.includes('bike')) return { primary: ['gluteus_maximus', 'rectus_femoris', 'gastrocnemius'], secondary: ['hamstrings', 'soleus'], stabilisers: ['core'] };
    if (id.includes('rower')) return { primary: ['latissimus_dorsi', 'rectus_femoris', 'gluteus_maximus'], secondary: ['hamstrings', 'biceps_brachii'], stabilisers: ['erector_spinae', 'core'] };
    if (id.includes('reformer')) return { primary: ['core', 'rectus_abdominis'], secondary: ['obliques', 'gluteus_medius'], stabilisers: ['erector_spinae'] };
    return { primary: ['core'], secondary: [], stabilisers: [] };
  }

  window.RevoMuscles = { renderDiagram, mapEquipToAnatomy };
})();
