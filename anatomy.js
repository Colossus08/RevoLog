/* RevoLog — Central Muscle Anatomy Registry
 * Single source of truth for anatomical muscle IDs, display labels,
 * broad navigation categories, and superficial/deep notes.
 */
(function () {
  'use strict';

  const MUSCLES = {
    // Chest
    upper_chest: { label: 'Clavicular Pec (Upper)', short: 'Upper Chest', category: 'chest', view: 'front', deep: false },
    lower_chest: { label: 'Sternocostal Pec (Mid/Lower)', short: 'Mid/Lower Chest', category: 'chest', view: 'front', deep: false },

    // Shoulders & Rotator Cuff
    anterior_deltoid: { label: 'Anterior Deltoid', short: 'Front Delt', category: 'shoulders', view: 'front', deep: false },
    lateral_deltoid: { label: 'Lateral Deltoid', short: 'Side Delt', category: 'shoulders', view: 'both', deep: false },
    posterior_deltoid: { label: 'Posterior Deltoid', short: 'Rear Delt', category: 'shoulders', view: 'back', deep: false },
    supraspinatus: { label: 'Supraspinatus', short: 'Supraspinatus', category: 'shoulders', view: 'back', deep: true },
    rotator_cuff: { label: 'External Rotators (Rotator Cuff)', short: 'Rotator Cuff', category: 'shoulders', view: 'back', deep: true },

    // Back
    upper_trapezius: { label: 'Upper Trapezius', short: 'Upper Traps', category: 'back', view: 'back', deep: false },
    middle_trapezius: { label: 'Middle Trapezius', short: 'Mid Traps', category: 'back', view: 'back', deep: false },
    lower_trapezius: { label: 'Lower Trapezius', short: 'Lower Traps', category: 'back', view: 'back', deep: false },
    rhomboids: { label: 'Rhomboids', short: 'Rhomboids', category: 'back', view: 'back', deep: true },
    latissimus_dorsi: { label: 'Latissimus Dorsi', short: 'Lats', category: 'back', view: 'back', deep: false },
    teres_major: { label: 'Teres Major', short: 'Teres Major', category: 'back', view: 'back', deep: false },
    erector_spinae: { label: 'Erector Spinae', short: 'Spinal Erectors', category: 'back', view: 'back', deep: false },

    // Arms
    biceps_brachii: { label: 'Biceps Brachii', short: 'Biceps', category: 'arms', view: 'front', deep: false },
    brachialis: { label: 'Brachialis', short: 'Brachialis', category: 'arms', view: 'front', deep: true },
    brachioradialis: { label: 'Brachioradialis', short: 'Brachioradialis', category: 'arms', view: 'front', deep: false },
    triceps_brachii: { label: 'Triceps Brachii', short: 'Triceps', category: 'arms', view: 'back', deep: false },
    triceps_long_head: { label: 'Triceps Brachii (Long Head)', short: 'Triceps (Long)', category: 'arms', view: 'back', deep: false },
    anconeus: { label: 'Anconeus', short: 'Anconeus', category: 'arms', view: 'back', deep: false },

    // Core & Hip Flexors
    rectus_abdominis: { label: 'Rectus Abdominis', short: 'Abs', category: 'core', view: 'front', deep: false },
    obliques: { label: 'Obliques', short: 'Obliques', category: 'core', view: 'front', deep: false },
    core: { label: 'Trunk Stabilisers (Core)', short: 'Core', category: 'core', view: 'front', deep: true },
    serratus_anterior: { label: 'Serratus Anterior', short: 'Serratus', category: 'core', view: 'front', deep: false },
    hip_flexors: { label: 'Hip Flexors (Iliopsoas)', short: 'Hip Flexors', category: 'core', view: 'front', deep: true },

    // Glutes & Legs
    gluteus_maximus: { label: 'Gluteus Maximus', short: 'Glute Max', category: 'legs', view: 'back', deep: false },
    gluteus_medius: { label: 'Gluteus Medius / Minimus', short: 'Glute Med/Min', category: 'legs', view: 'back', deep: false },
    tfl: { label: 'Tensor Fasciae Latae', short: 'TFL', category: 'legs', view: 'front', deep: false },
    rectus_femoris: { label: 'Rectus Femoris', short: 'Rectus Femoris', category: 'legs', view: 'front', deep: false },
    vastus_lateralis: { label: 'Vastus Lateralis', short: 'Vastus Lat.', category: 'legs', view: 'front', deep: false },
    vastus_medialis: { label: 'Vastus Medialis', short: 'Vastus Med.', category: 'legs', view: 'front', deep: false },
    adductors: { label: 'Adductor Magnus / Group', short: 'Adductors', category: 'legs', view: 'front', deep: false },
    hamstrings: { label: 'Hamstrings', short: 'Hamstrings', category: 'legs', view: 'back', deep: false },
    gastrocnemius: { label: 'Gastrocnemius', short: 'Gastrocnemius', category: 'legs', view: 'back', deep: false },
    soleus: { label: 'Soleus', short: 'Soleus', category: 'legs', view: 'back', deep: true },
  };

  function get(id) {
    return MUSCLES[id] || null;
  }

  function has(id) {
    return Object.prototype.hasOwnProperty.call(MUSCLES, id);
  }

  function labelOf(id) {
    return MUSCLES[id] ? MUSCLES[id].short : id;
  }

  window.REVO_ANATOMY = { MUSCLES, get, has, labelOf };
})();
