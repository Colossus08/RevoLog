// Default gym equipment catalog, exercises & workout templates
// Everything is editable in-app under "My Gym".

window.REVO_DATA = {
  gym: {
    id: 'hoppers-crossing',
    name: 'My Gym',
    address: 'Commercial Gym Floor',
    area: 'Metric · KG',
    unit: 'kg',
  },

  zones: [
    { id: 'racks', name: 'Free Weights & Racks', short: 'Racks', color: '#a3e635' },
    { id: 'plate', name: 'Plate-Loaded', short: 'Plate', color: '#38bdf8' },
    { id: 'pin', name: 'Pin-Loaded', short: 'Pin', color: '#c084fc' },
    { id: 'cables', name: 'Cables', short: 'Cables', color: '#fb923c' },
    { id: 'turf', name: 'Functional Turf', short: 'Turf', color: '#f43f5e' },
    { id: 'cardio', name: 'Cardio Deck', short: 'Cardio', color: '#2dd4bf' },
    { id: 'recovery', name: 'Studio & Recovery', short: 'Recovery', color: '#facc15' },
  ],

  equipment: [
    // Free Weights & Racks
    { id: 'custom_1798795451840', name: 'bicep curls', zone: 'racks', loadType: 'barbell', barWeight: 10, step: 2.5, count: 1, verified: true, defaultNote: 'Preacher curl bench — adjust seat so armpits rest cleanly over top edge.' },
    { id: 'custom_1798794696806', name: 'Chest Press', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 1, verified: true, defaultNote: 'Pin-loaded converging chest press with red-tipped handles.' },
    { id: 'custom_1798713716143', name: 'Standing Calf Machine', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 1, verified: true, defaultNote: 'Straight-knee standing calf raise — pauses at bottom stretch.' },
    { id: 'squat-rack', name: 'Squat Rack (10x)', zone: 'racks', loadType: 'barbell', barWeight: 20, step: 2.5, count: 10, verified: true, defaultNote: 'Metric 20 kg bar, safety pins at chest/hip height.' },
    { id: 'smith-machine', name: 'Smith Machine (2x)', zone: 'racks', loadType: 'barbell', barWeight: 20, step: 2.5, count: 2, verified: true, defaultNote: 'Guided bar path — great for solo failure sets.' },
    { id: 'dumbbells', name: 'Dumbbells (up to 60 kg)', zone: 'racks', loadType: 'dumbbell', barWeight: 0, step: 2, count: 1, verified: true, defaultNote: 'Multiple sets up to 60 kg.' },
    { id: 'bench', name: 'Flat / Incline Bench', zone: 'racks', loadType: 'dumbbell', barWeight: 0, step: 2, count: 1, verified: true, defaultNote: 'Incline 30° for upper chest, 75–85° for shoulders.' },
    { id: 'fixed-barbell', name: 'Fixed Barbell / EZ Bar', zone: 'racks', loadType: 'fixed', barWeight: 0, step: 2.5, count: 1, verified: true, defaultNote: 'Quick curls, skullcrushers, and upright rows.' },
    { id: 'dip-pullup', name: 'Pull-Up / Dip Station', zone: 'racks', loadType: 'bodyweight', barWeight: 0, step: 2.5, count: 1, verified: true, defaultNote: 'Use belt or dumbbell for weighted reps.' },

    // Plate-Loaded
    { id: 'pl-leg-press', name: 'Plate-Loaded Leg Press', zone: 'plate', loadType: 'plate', barWeight: 0, step: 5, count: 2, verified: true, defaultNote: 'Record plate weight per side or total — be consistent.' },
    { id: 'pl-v-squat', name: 'V-Squat / Hack Squat', zone: 'plate', loadType: 'plate', barWeight: 0, step: 5, count: 1, verified: true, defaultNote: 'Lower foot placement biases quads; higher biases glutes.' },
    { id: 'pl-hip-thrust', name: 'Hip Thrust Machine', zone: 'plate', loadType: 'plate', barWeight: 0, step: 5, count: 1, verified: true, defaultNote: 'Verify exact setup on next visit.' },
    { id: 'pl-incline-chest', name: 'Plate-Loaded Incline Chest Press', zone: 'plate', loadType: 'plate', barWeight: 0, step: 2.5, count: 1, verified: true, defaultNote: 'Converging press path — lock shoulder blades back.' },
    { id: 'pl-flat-chest', name: 'Plate-Loaded Chest Press', zone: 'plate', loadType: 'plate', barWeight: 0, step: 2.5, count: 1, verified: true, defaultNote: '' },
    { id: 'pl-high-row', name: 'Plate-Loaded High Row', zone: 'plate', loadType: 'plate', barWeight: 0, step: 2.5, count: 1, verified: true, defaultNote: 'Drive elbows down and back toward hips.' },
    { id: 'pl-front-pulldown', name: 'Plate-Loaded Front Pulldown', zone: 'plate', loadType: 'plate', barWeight: 0, step: 2.5, count: 1, verified: true, defaultNote: '' },
    { id: 'pl-calf-raise', name: 'Calf Raise Machine', zone: 'plate', loadType: 'plate', barWeight: 0, step: 5, count: 1, verified: true, defaultNote: 'Pause 1–2s in the bottom stretch.' },

    // Pin-Loaded
    { id: 'pin-chest-press', name: 'Pin-Loaded Chest Press', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 2, verified: true, defaultNote: 'Set seat so handles align with mid-chest.' },
    { id: 'pin-shoulder-press', name: 'Pin-Loaded Shoulder Press', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 2, verified: true, defaultNote: 'Handles slightly in front of ears at bottom.' },
    { id: 'pin-lateral-raise', name: 'Lateral Raise Machine (Deltoid)', zone: 'pin', loadType: 'pin', barWeight: 0, step: 2.5, count: 1, verified: true, defaultNote: 'Align shoulder joint with pivot; keep shoulders down.' },
    { id: 'pin-pec-fly', name: 'Pec Fly / Rear Delt', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 2, verified: true, defaultNote: 'Flip arms back for reverse fly.' },
    { id: 'pin-lat-pulldown', name: 'Lat Pulldown', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 2, verified: true, defaultNote: 'Wide bar or MAG grip; lock thighs tightly under pad.' },
    { id: 'pin-seated-row', name: 'Seated Row', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 2, verified: true, defaultNote: 'Pause at torso, control the stretch.' },
    { id: 'pin-leg-ext', name: 'Leg Extension', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 2, verified: true, defaultNote: 'Align knee joint with pivot bolt.' },
    { id: 'pin-leg-curl', name: 'Seated / Lying Leg Curl', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 2, verified: true, defaultNote: 'Keep hips pinned down.' },
    { id: 'pin-abductor', name: 'Hip Abductor / Adductor', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 1, verified: true, defaultNote: '' },
    { id: 'pin-bicep-tricep', name: 'Arm Curl / Tricep Machine', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 1, verified: true, defaultNote: '' },

    // Cables
    { id: 'cable-station', name: 'Cable Crossover / Functional Trainer', zone: 'cables', loadType: 'pin', barWeight: 0, step: 2.5, count: 2, verified: true, defaultNote: 'Keep rope, D-handle, and straight bar attachments handy.' },

    // Functional Turf
    { id: 'turf-sled', name: 'Prowler / Sled Track', zone: 'turf', loadType: 'plate', barWeight: 0, step: 10, count: 1, verified: true, defaultNote: 'Great 5–10 min conditioning finisher.' },
    { id: 'turf-ropes', name: 'Battle Ropes', zone: 'turf', loadType: 'bodyweight', barWeight: 0, step: 0, count: 1, verified: true, defaultNote: 'Intervals: 20–30s on, 30–40s off.' },
    { id: 'turf-kb', name: 'Kettlebells / Slam Balls / Plyo Box', zone: 'turf', loadType: 'dumbbell', barWeight: 0, step: 4, count: 1, verified: true, defaultNote: '' },

    // Cardio Deck
    { id: 'cardio-treadmill', name: 'Treadmill', zone: 'cardio', loadType: 'bodyweight', barWeight: 0, step: 0, count: 1, verified: true, defaultNote: 'Incline walk (10–12%, 4–5 km/h) for low-impact LISS.' },
    { id: 'cardio-stair', name: 'Stair Climber', zone: 'cardio', loadType: 'bodyweight', barWeight: 0, step: 0, count: 1, verified: true, defaultNote: '' },
    { id: 'cardio-bike', name: 'Air / Spin Bike', zone: 'cardio', loadType: 'bodyweight', barWeight: 0, step: 0, count: 1, verified: true, defaultNote: '' },
    { id: 'cardio-rower', name: 'Rowing Machine', zone: 'cardio', loadType: 'bodyweight', barWeight: 0, step: 0, count: 1, verified: true, defaultNote: '' },

    // Studio & Recovery
    { id: 'recovery-zone', name: 'Recovery Zone (Massage / Rollers)', zone: 'recovery', loadType: 'bodyweight', barWeight: 0, step: 0, count: 1, verified: true, defaultNote: 'Massage chairs, guns, foam rollers — check membership tier.' },
    { id: 'reformer', name: 'The Studio (Reformer Pilates)', zone: 'recovery', loadType: 'bodyweight', barWeight: 0, step: 0, count: 21, verified: true, defaultNote: '21 beds — check membership tier.' },
  ],

  exercises: [
    // Chest
    { id: 'barbell-bench', name: 'Barbell Bench Press', muscle: 'chest', pattern: 'push', compound: true, equip: 'squat-rack', busyOk: false, reps: '6–10', rest: 150, cue: 'Feet planted, shoulder blades retracted & depressed, wrists stacked, controlled lowering to mid-lower chest.', anatomy: { primary: ['lower_chest', 'upper_chest'], secondary: ['anterior_deltoid', 'triceps_brachii'], stabilisers: ['core', 'serratus_anterior'] }, swaps: ['db-bench', 'pl-flat-chest', 'pin-chest-press', 'smith-bench'] },
    { id: 'db-bench', name: 'Dumbbell Flat Press', muscle: 'chest', pattern: 'push', compound: true, equip: 'dumbbells', busyOk: true, reps: '8–12', rest: 120, cue: 'Shoulder blades pinned back, comfortable elbow path, controlled stretch at bottom without forcing depth.', anatomy: { primary: ['lower_chest', 'upper_chest'], secondary: ['anterior_deltoid', 'triceps_brachii'], stabilisers: ['core', 'rotator_cuff'] }, swaps: ['barbell-bench', 'pl-flat-chest', 'pin-chest-press'] },
    { id: 'smith-bench', name: 'Smith Machine Incline Press', muscle: 'chest', pattern: 'push', compound: true, equip: 'smith-machine', busyOk: false, reps: '8–12', rest: 120, cue: 'Bench at ~30°, guided bar path to upper chest; keep shoulder blades stable against pad.', anatomy: { primary: ['upper_chest'], secondary: ['anterior_deltoid', 'triceps_brachii', 'lower_chest'], stabilisers: ['core'] }, swaps: ['db-incline', 'pl-incline-chest', 'barbell-bench'] },
    { id: 'db-incline', name: 'Incline Dumbbell Press', muscle: 'chest', pattern: 'push', compound: true, equip: 'dumbbells', busyOk: true, reps: '8–12', rest: 120, cue: 'Bench at ~30°, control the lowering phase, press upward and slightly inward without shrugging.', anatomy: { primary: ['upper_chest'], secondary: ['anterior_deltoid', 'triceps_brachii', 'lower_chest'], stabilisers: ['core', 'rotator_cuff'] }, swaps: ['pl-incline-chest', 'smith-bench', 'pin-chest-press'] },
    { id: 'pl-incline-press', name: 'Plate-Loaded Incline Press', muscle: 'chest', pattern: 'push', compound: true, equip: 'pl-incline-chest', busyOk: false, reps: '8–12', rest: 120, cue: 'Keep shoulder blades down and back against the pad; controlled return before next rep.', anatomy: { primary: ['upper_chest'], secondary: ['anterior_deltoid', 'triceps_brachii', 'lower_chest'], stabilisers: ['core'] }, swaps: ['db-incline', 'smith-bench', 'pin-chest-press'] },
    { id: 'pl-flat-press', name: 'Plate-Loaded Chest Press', muscle: 'chest', pattern: 'push', compound: true, equip: 'pl-flat-chest', busyOk: false, reps: '8–12', rest: 120, cue: 'Handles aligned with mid-chest, drive smoothly forward without shrugging shoulders.', anatomy: { primary: ['lower_chest', 'upper_chest'], secondary: ['anterior_deltoid', 'triceps_brachii'], stabilisers: ['core'] }, swaps: ['pin-chest-press', 'db-bench', 'barbell-bench'] },
    { id: 'pin-chest-press-ex', name: 'Pin-Loaded Chest Press', muscle: 'chest', pattern: 'push', compound: true, equip: 'pin-chest-press', busyOk: true, reps: '10–12', rest: 90, cue: 'Adjust seat so handles align with mid-chest; smooth, controlled tempo throughout.', anatomy: { primary: ['lower_chest', 'upper_chest'], secondary: ['anterior_deltoid', 'triceps_brachii'], stabilisers: ['core'] }, swaps: ['pl-flat-press', 'db-bench', 'pec-fly'] },
    { id: 'pec-fly', name: 'Pec Fly Machine', muscle: 'chest', pattern: 'push', compound: false, equip: 'pin-pec-fly', busyOk: true, reps: '12–15', rest: 75, cue: 'Keep a soft, fixed bend in the elbows; bring arms together in front of chest without locking out.', anatomy: { primary: ['lower_chest', 'upper_chest'], secondary: ['anterior_deltoid'], stabilisers: ['core'] }, swaps: ['cable-fly'] },
    { id: 'cable-fly', name: 'Cable Chest Fly', muscle: 'chest', pattern: 'push', compound: false, equip: 'cable-station', busyOk: true, reps: '12–15', rest: 75, cue: 'Staggered stance, slight elbow bend fixed throughout, sweep hands together smoothly.', anatomy: { primary: ['lower_chest', 'upper_chest'], secondary: ['anterior_deltoid'], stabilisers: ['core'] }, swaps: ['pec-fly'] },

    // Shoulders
    { id: 'ohp', name: 'Barbell Overhead Press', muscle: 'shoulders', pattern: 'push', compound: true, equip: 'squat-rack', busyOk: false, reps: '6–10', rest: 150, cue: 'Brace glutes & trunk, press bar vertically overhead without excessive lower-back arch.', anatomy: { primary: ['anterior_deltoid', 'lateral_deltoid'], secondary: ['triceps_brachii', 'upper_trapezius'], stabilisers: ['core', 'serratus_anterior', 'erector_spinae'] }, swaps: ['db-ohp', 'pin-shoulder-press-ex'] },
    { id: 'db-ohp', name: 'Seated Dumbbell Shoulder Press', muscle: 'shoulders', pattern: 'push', compound: true, equip: 'dumbbells', busyOk: true, reps: '8–12', rest: 120, cue: 'Back support at 75–80°, lower with control to roughly ear/chin level and press overhead.', anatomy: { primary: ['anterior_deltoid', 'lateral_deltoid'], secondary: ['triceps_brachii'], stabilisers: ['core', 'rotator_cuff', 'upper_trapezius'] }, swaps: ['pin-shoulder-press-ex', 'ohp'] },
    { id: 'pin-shoulder-press-ex', name: 'Machine Shoulder Press', muscle: 'shoulders', pattern: 'push', compound: true, equip: 'pin-shoulder-press', busyOk: true, reps: '10–12', rest: 90, cue: 'Keep ribs down and elbows slightly forward of torso; avoid slamming weight stack.', anatomy: { primary: ['anterior_deltoid', 'lateral_deltoid'], secondary: ['triceps_brachii'], stabilisers: ['core', 'upper_trapezius'] }, swaps: ['db-ohp', 'ohp'] },
    { id: 'db-lat-raise', name: 'Dumbbell Lateral Raise', muscle: 'shoulders', pattern: 'push', compound: false, equip: 'dumbbells', busyOk: true, reps: '12–15', rest: 60, cue: 'Raise arms slightly forward of torso (scapular plane) to shoulder height without swinging.', anatomy: { primary: ['lateral_deltoid'], secondary: ['supraspinatus', 'anterior_deltoid'], stabilisers: ['upper_trapezius', 'serratus_anterior', 'core'] }, swaps: ['machine-lat-raise', 'cable-lat-raise'] },
    { id: 'machine-lat-raise', name: 'Machine Lateral Raise', muscle: 'shoulders', pattern: 'push', compound: false, equip: 'pin-lateral-raise', busyOk: true, reps: '12–15', rest: 60, cue: 'Keep shoulders down away from ears; drive pads outward smoothly with control.', anatomy: { primary: ['lateral_deltoid'], secondary: ['supraspinatus', 'anterior_deltoid'], stabilisers: ['upper_trapezius', 'core'] }, swaps: ['db-lat-raise', 'cable-lat-raise'] },
    { id: 'cable-lat-raise', name: 'Cable Lateral Raise', muscle: 'shoulders', pattern: 'push', compound: false, equip: 'cable-station', busyOk: true, reps: '12–15', rest: 60, cue: 'Low pulley beside body; raise smoothly in the scapular plane with constant tension.', anatomy: { primary: ['lateral_deltoid'], secondary: ['supraspinatus', 'anterior_deltoid'], stabilisers: ['upper_trapezius', 'core'] }, swaps: ['machine-lat-raise', 'db-lat-raise'] },
    { id: 'rear-delt-fly', name: 'Reverse Pec Deck (Rear Delt)', muscle: 'shoulders', pattern: 'pull', compound: false, equip: 'pin-pec-fly', busyOk: true, reps: '12–15', rest: 60, cue: 'Chest against pad, keep shoulders down, sweep arms wide behind torso using rear delts.', anatomy: { primary: ['posterior_deltoid'], secondary: ['middle_trapezius', 'rhomboids'], stabilisers: ['rotator_cuff', 'core'] }, swaps: ['face-pull'] },
    { id: 'face-pull', name: 'Cable Face Pull', muscle: 'shoulders', pattern: 'pull', compound: false, equip: 'cable-station', busyOk: true, reps: '12–15', rest: 60, cue: 'High pulley with rope; pull toward forehead while externally rotating hands back.', anatomy: { primary: ['posterior_deltoid', 'rotator_cuff'], secondary: ['middle_trapezius', 'rhomboids'], stabilisers: ['lower_trapezius', 'core'] }, swaps: ['rear-delt-fly'] },

    // Triceps
    { id: 'cable-pushdown', name: 'Cable Tricep Pushdown', muscle: 'triceps', pattern: 'push', compound: false, equip: 'cable-station', busyOk: true, reps: '10–15', rest: 60, cue: 'High pulley; keep elbows steady by ribs and extend forearms downward with control.', anatomy: { primary: ['triceps_brachii'], secondary: ['anconeus'], stabilisers: ['core', 'anterior_deltoid'] }, swaps: ['oh-tricep-cable', 'dips'] },
    { id: 'oh-tricep-cable', name: 'Overhead Cable Tricep Ext.', muscle: 'triceps', pattern: 'push', compound: false, equip: 'cable-station', busyOk: true, reps: '10–15', rest: 60, cue: 'Facing away with arms overhead for long-head emphasis; extend forearms cleanly.', anatomy: { primary: ['triceps_long_head', 'triceps_brachii'], secondary: ['anconeus'], stabilisers: ['core'] }, swaps: ['cable-pushdown', 'skullcrusher'] },
    { id: 'skullcrusher', name: 'EZ-Bar Skullcrusher', muscle: 'triceps', pattern: 'push', compound: false, equip: 'fixed-barbell', busyOk: true, reps: '10–12', rest: 75, cue: 'Lower EZ bar with control behind forehead; keep upper arms stable.', anatomy: { primary: ['triceps_brachii'], secondary: ['anconeus'], stabilisers: ['anterior_deltoid', 'core'] }, swaps: ['oh-tricep-cable', 'cable-pushdown'] },
    { id: 'dips', name: 'Assisted / Weighted Dips', muscle: 'triceps', pattern: 'push', compound: true, equip: 'dip-pullup', busyOk: true, reps: '8–12', rest: 90, cue: 'More upright torso emphasises triceps; forward lean increases chest contribution.', anatomy: { primary: ['triceps_brachii'], secondary: ['lower_chest', 'anterior_deltoid'], stabilisers: ['core', 'serratus_anterior'] }, swaps: ['cable-pushdown', 'pin-chest-press-ex'] },

    // Back
    { id: 'lat-pulldown', name: 'Lat Pulldown', muscle: 'back', pattern: 'pull', compound: true, equip: 'pin-lat-pulldown', busyOk: true, reps: '8–12', rest: 90, cue: 'Start from controlled overhead reach, pull bar to upper chest, avoid excessive lean-back and control the return.', anatomy: { primary: ['latissimus_dorsi'], secondary: ['teres_major', 'biceps_brachii', 'brachialis'], stabilisers: ['lower_trapezius', 'core'] }, swaps: ['pullups', 'pl-front-pd'] },
    { id: 'pl-front-pd', name: 'Plate-Loaded Front Pulldown', muscle: 'back', pattern: 'pull', compound: true, equip: 'pl-front-pulldown', busyOk: false, reps: '8–12', rest: 105, cue: 'Secure thighs under pad; drive elbows down toward hips and control the eccentric.', anatomy: { primary: ['latissimus_dorsi'], secondary: ['teres_major', 'biceps_brachii'], stabilisers: ['lower_trapezius', 'core'] }, swaps: ['lat-pulldown', 'pullups'] },
    { id: 'pullups', name: 'Pull-Ups / Chin-Ups', muscle: 'back', pattern: 'pull', compound: true, equip: 'dip-pullup', busyOk: true, reps: '6–10', rest: 120, cue: 'Controlled hang at bottom; pull chest toward bar without swinging legs.', anatomy: { primary: ['latissimus_dorsi'], secondary: ['biceps_brachii', 'teres_major', 'brachialis'], stabilisers: ['core', 'lower_trapezius'] }, swaps: ['lat-pulldown', 'pl-front-pd'] },
    { id: 'seated-row', name: 'Pin-Loaded Seated Row', muscle: 'back', pattern: 'pull', compound: true, equip: 'pin-seated-row', busyOk: true, reps: '10–12', rest: 90, cue: 'Allow shoulder blades to glide forward slightly, then retract and pull elbows back past torso.', anatomy: { primary: ['middle_trapezius', 'rhomboids', 'latissimus_dorsi'], secondary: ['posterior_deltoid', 'biceps_brachii'], stabilisers: ['erector_spinae', 'core'] }, swaps: ['pl-high-row-ex', 'db-row', 'cable-row'] },
    { id: 'pl-high-row-ex', name: 'Plate-Loaded High Row', muscle: 'back', pattern: 'pull', compound: true, equip: 'pl-high-row', busyOk: false, reps: '8–12', rest: 105, cue: 'Chest braced on pad; pull down and back along the converging arm path with control.', anatomy: { primary: ['latissimus_dorsi', 'middle_trapezius'], secondary: ['rhomboids', 'posterior_deltoid', 'biceps_brachii'], stabilisers: ['core'] }, swaps: ['seated-row', 'db-row'] },
    { id: 'db-row', name: 'One-Arm Dumbbell Row', muscle: 'back', pattern: 'pull', compound: true, equip: 'dumbbells', busyOk: true, reps: '8–12', rest: 90, cue: 'Neutral spine supported on bench; drive elbow back toward hip without rotating torso.', anatomy: { primary: ['latissimus_dorsi'], secondary: ['rhomboids', 'middle_trapezius', 'posterior_deltoid', 'biceps_brachii'], stabilisers: ['core', 'obliques'] }, swaps: ['seated-row', 'pl-high-row-ex', 'cable-row'] },
    { id: 'cable-row', name: 'Seated Cable Row', muscle: 'back', pattern: 'pull', compound: true, equip: 'cable-station', busyOk: true, reps: '10–12', rest: 90, cue: 'Low pulley, upright torso; pull handle to lower ribs without swinging lower back.', anatomy: { primary: ['latissimus_dorsi', 'middle_trapezius', 'rhomboids'], secondary: ['posterior_deltoid', 'biceps_brachii'], stabilisers: ['erector_spinae', 'core'] }, swaps: ['seated-row', 'db-row'] },
    { id: 'bb-row', name: 'Barbell Bent-Over Row', muscle: 'back', pattern: 'pull', compound: true, equip: 'squat-rack', busyOk: false, reps: '6–10', rest: 120, cue: 'Hip-hinge with neutral spine; pull bar smoothly toward lower ribs/abdomen.', anatomy: { primary: ['latissimus_dorsi', 'middle_trapezius', 'rhomboids'], secondary: ['posterior_deltoid', 'biceps_brachii', 'erector_spinae'], stabilisers: ['core', 'hamstrings', 'gluteus_maximus'] }, swaps: ['db-row', 'seated-row', 'pl-high-row-ex'] },

    // Biceps & Forearms
    { id: 'db-curl', name: 'Dumbbell Bicep Curl', muscle: 'biceps', pattern: 'pull', compound: false, equip: 'dumbbells', busyOk: true, reps: '10–12', rest: 60, cue: 'Keep upper arms steady at sides, supinate wrists cleanly, avoid torso momentum.', anatomy: { primary: ['biceps_brachii'], secondary: ['brachialis', 'brachioradialis'], stabilisers: ['core', 'anterior_deltoid'] }, swaps: ['ez-curl', 'cable-curl'] },
    { id: 'incline-db-curl', name: 'Incline Dumbbell Curl', muscle: 'biceps', pattern: 'pull', compound: false, equip: 'dumbbells', busyOk: true, reps: '10–12', rest: 60, cue: 'Bench at 45–60°; keep elbows pinned slightly behind torso and lower under control.', anatomy: { primary: ['biceps_brachii'], secondary: ['brachialis', 'brachioradialis'], stabilisers: ['anterior_deltoid', 'core'] }, swaps: ['cable-curl', 'db-curl'] },
    { id: 'hammer-curl', name: 'Dumbbell Hammer Curl', muscle: 'biceps', pattern: 'pull', compound: false, equip: 'dumbbells', busyOk: true, reps: '10–12', rest: 60, cue: 'Neutral (thumbs-up) grip shifts greater relative emphasis to brachialis and brachioradialis.', anatomy: { primary: ['brachialis', 'brachioradialis'], secondary: ['biceps_brachii'], stabilisers: ['core'] }, swaps: ['cable-curl', 'ez-curl'] },
    { id: 'ez-curl', name: 'EZ-Bar Curl', muscle: 'biceps', pattern: 'pull', compound: false, equip: 'fixed-barbell', busyOk: true, reps: '10–12', rest: 60, cue: 'Semi-supinated grip reduces wrist strain; control lowering for 2 seconds.', anatomy: { primary: ['biceps_brachii'], secondary: ['brachialis', 'brachioradialis'], stabilisers: ['core'] }, swaps: ['db-curl', 'cable-curl'] },
    { id: 'cable-curl', name: 'Cable Bicep Curl', muscle: 'biceps', pattern: 'pull', compound: false, equip: 'cable-station', busyOk: true, reps: '12–15', rest: 60, cue: 'Low pulley; keep elbows steady and control tension through the full arc.', anatomy: { primary: ['biceps_brachii'], secondary: ['brachialis', 'brachioradialis'], stabilisers: ['core'] }, swaps: ['db-curl', 'ez-curl'] },

    // Quads & Legs
    { id: 'back-squat', name: 'Barbell Back Squat', muscle: 'quads', pattern: 'legs', compound: true, equip: 'squat-rack', busyOk: false, reps: '5–8', rest: 180, cue: 'Brace trunk before descending, knees track in line with toes, squat to a depth that preserves neutral spine.', anatomy: { primary: ['rectus_femoris', 'vastus_lateralis', 'vastus_medialis', 'gluteus_maximus'], secondary: ['adductors', 'hamstrings', 'erector_spinae'], stabilisers: ['core'] }, swaps: ['leg-press', 'v-squat', 'smith-squat'] },
    { id: 'smith-squat', name: 'Smith Machine Squat', muscle: 'quads', pattern: 'legs', compound: true, equip: 'smith-machine', busyOk: false, reps: '8–12', rest: 120, cue: 'Set safety stops first; feet slightly forward can increase relative knee-flexion demand on quads.', anatomy: { primary: ['rectus_femoris', 'vastus_lateralis', 'vastus_medialis', 'gluteus_maximus'], secondary: ['adductors'], stabilisers: ['core'] }, swaps: ['v-squat', 'leg-press', 'back-squat'] },
    { id: 'v-squat', name: 'V-Squat / Hack Squat', muscle: 'quads', pattern: 'legs', compound: true, equip: 'pl-v-squat', busyOk: false, reps: '8–12', rest: 150, cue: 'Keep lower back supported on the pad; stop before pelvis tucks under.', anatomy: { primary: ['rectus_femoris', 'vastus_lateralis', 'vastus_medialis', 'gluteus_maximus'], secondary: ['adductors'], stabilisers: ['core'] }, swaps: ['leg-press', 'smith-squat', 'back-squat'] },
    { id: 'leg-press', name: 'Plate-Loaded Leg Press', muscle: 'quads', pattern: 'legs', compound: true, equip: 'pl-leg-press', busyOk: false, reps: '8–12', rest: 120, cue: 'Stable foot placement; lower under control without pelvis lifting off seat, avoid aggressive knee lockout.', anatomy: { primary: ['rectus_femoris', 'vastus_lateralis', 'vastus_medialis', 'gluteus_maximus'], secondary: ['adductors', 'hamstrings'], stabilisers: ['core'] }, swaps: ['v-squat', 'back-squat', 'bulgarian-split'] },
    { id: 'bulgarian-split', name: 'Bulgarian Split Squat', muscle: 'quads', pattern: 'legs', compound: true, equip: 'dumbbells', busyOk: true, reps: '8–12', rest: 90, cue: 'Slightly upright torso increases quad demand; slight forward hinge increases glute emphasis.', anatomy: { primary: ['rectus_femoris', 'vastus_lateralis', 'vastus_medialis', 'gluteus_maximus'], secondary: ['hamstrings', 'adductors'], stabilisers: ['gluteus_medius', 'core'] }, swaps: ['db-lunge', 'leg-press'] },
    { id: 'db-lunge', name: 'Dumbbell Walking Lunge', muscle: 'quads', pattern: 'legs', compound: true, equip: 'dumbbells', busyOk: true, reps: '10–12', rest: 90, cue: 'Step cleanly, keep front knee aligned over toes, drive smoothly through full front foot.', anatomy: { primary: ['rectus_femoris', 'vastus_lateralis', 'vastus_medialis', 'gluteus_maximus'], secondary: ['hamstrings', 'adductors'], stabilisers: ['gluteus_medius', 'core'] }, swaps: ['bulgarian-split', 'leg-press'] },
    { id: 'leg-ext', name: 'Leg Extension', muscle: 'quads', pattern: 'legs', compound: false, equip: 'pin-leg-ext', busyOk: true, reps: '12–15', rest: 75, cue: 'Align knee joint with machine pivot bolt; extend lower legs smoothly and control the lowering.', anatomy: { primary: ['rectus_femoris', 'vastus_lateralis', 'vastus_medialis'], secondary: [], stabilisers: ['core'] }, swaps: ['bulgarian-split'] },

    // Hamstrings, Glutes & Calves
    { id: 'rdl', name: 'Barbell Romanian Deadlift', muscle: 'hamstrings', pattern: 'legs', compound: true, equip: 'squat-rack', busyOk: false, reps: '6–10', rest: 150, cue: 'Soft knee bend, push hips straight back keeping bar close to thighs; stop before lower back rounds.', anatomy: { primary: ['hamstrings', 'gluteus_maximus'], secondary: ['erector_spinae', 'adductors'], stabilisers: ['core', 'latissimus_dorsi', 'upper_trapezius'] }, swaps: ['db-rdl', 'leg-curl'] },
    { id: 'db-rdl', name: 'Dumbbell RDL', muscle: 'hamstrings', pattern: 'legs', compound: true, equip: 'dumbbells', busyOk: true, reps: '8–12', rest: 105, cue: 'Hinge at the hips with neutral spine; stop when hips stop traveling back rather than forcing floor depth.', anatomy: { primary: ['hamstrings', 'gluteus_maximus'], secondary: ['erector_spinae', 'adductors'], stabilisers: ['core', 'latissimus_dorsi'] }, swaps: ['rdl', 'leg-curl'] },
    { id: 'leg-curl', name: 'Seated / Lying Leg Curl', muscle: 'hamstrings', pattern: 'legs', compound: false, equip: 'pin-leg-curl', busyOk: true, reps: '10–15', rest: 75, cue: 'Align knees with pivot; keep hips pinned to pad while flexing knees through a controlled range.', anatomy: { primary: ['hamstrings'], secondary: ['gastrocnemius'], stabilisers: ['core'] }, swaps: ['db-rdl'] },
    { id: 'hip-thrust', name: 'Hip Thrust Machine', muscle: 'glutes', pattern: 'legs', compound: true, equip: 'pl-hip-thrust', busyOk: false, reps: '8–12', rest: 120, cue: 'Support upper back on pad, drive hips to full extension without hyperextending lower back.', anatomy: { primary: ['gluteus_maximus'], secondary: ['hamstrings', 'adductors'], stabilisers: ['core'] }, swaps: ['abductor', 'db-rdl'] },
    { id: 'abductor', name: 'Hip Abductor Machine', muscle: 'glutes', pattern: 'legs', compound: false, equip: 'pin-abductor', busyOk: true, reps: '12–15', rest: 60, cue: 'Drive knees outward against thigh pads with control; upright vs slight forward lean shifts upper-glute emphasis.', anatomy: { primary: ['gluteus_medius'], secondary: ['tfl', 'gluteus_maximus'], stabilisers: ['core'] }, swaps: ['hip-thrust'] },
    { id: 'preacher-bench-curl', name: 'Preacher Bench Bicep Curl', muscle: 'biceps', pattern: 'pull', compound: false, equip: 'custom_1798795451840', busyOk: true, reps: '10–12', rest: 60, cue: 'Keep upper arms flat on the pad; control the lowering without snapping elbows straight.', anatomy: { primary: ['biceps_brachii'], secondary: ['brachialis', 'brachioradialis'], stabilisers: ['core'] }, swaps: ['db-curl', 'ez-curl', 'cable-curl'] },
    { id: 'converging-chest-press-ex', name: 'Converging Chest Press', muscle: 'chest', pattern: 'push', compound: true, equip: 'custom_1798794696806', busyOk: true, reps: '8–12', rest: 90, cue: 'Keep shoulder blades pressed back; drive handles forward smoothly and control the return.', anatomy: { primary: ['lower_chest', 'upper_chest'], secondary: ['anterior_deltoid', 'triceps_brachii'], stabilisers: ['core'] }, swaps: ['pin-chest-press-ex', 'pl-flat-press', 'db-bench'] },
    { id: 'standing-calf-raise', name: 'Standing Calf Raise', muscle: 'calves', pattern: 'legs', compound: false, equip: 'custom_1798713716143', busyOk: true, reps: '12–16', rest: 60, cue: 'Keep knees nearly straight to emphasise gastrocnemius; pause 1–2s in the bottom stretch.', anatomy: { primary: ['gastrocnemius'], secondary: ['soleus'], stabilisers: ['core'] }, swaps: ['calf-raise'] },
    { id: 'calf-raise', name: 'Machine Calf Raise', muscle: 'calves', pattern: 'legs', compound: false, equip: 'pl-calf-raise', busyOk: true, reps: '12–16', rest: 60, cue: 'Pause 1–2s in the bottom stretch. Straight knee emphasises gastrocnemius; bent knee increases soleus emphasis.', anatomy: { primary: ['gastrocnemius', 'soleus'], secondary: [], stabilisers: ['core'] }, swaps: ['standing-calf-raise'] },

    // Core & Conditioning
    { id: 'cable-crunch', name: 'Cable Rope Crunch', muscle: 'core', pattern: 'core', compound: false, equip: 'cable-station', busyOk: true, reps: '12–15', rest: 60, cue: 'High pulley; flex the spine toward your hips rather than sitting back or pulling with arms.', anatomy: { primary: ['rectus_abdominis'], secondary: ['obliques'], stabilisers: ['hip_flexors'] }, swaps: ['hanging-knee'] },
    { id: 'hanging-knee', name: 'Hanging Knee / Leg Raise', muscle: 'core', pattern: 'core', compound: false, equip: 'dip-pullup', busyOk: true, reps: '10–15', rest: 60, cue: 'Raising legs alone loads hip flexors; actively curl pelvis up at the top to increase abdominal contribution.', anatomy: { primary: ['hip_flexors', 'rectus_abdominis'], secondary: ['obliques', 'rectus_femoris'], stabilisers: ['latissimus_dorsi', 'core'] }, swaps: ['cable-crunch'] },
    { id: 'sled-push', name: 'Sled Push', muscle: 'conditioning', pattern: 'finisher', compound: true, equip: 'turf-sled', busyOk: true, reps: '4×20m', rest: 60, cue: 'Low forward lean, steady arm lock, drive knees forward with rhythmic strides.', anatomy: { primary: ['rectus_femoris', 'vastus_lateralis', 'vastus_medialis', 'gluteus_maximus'], secondary: ['gastrocnemius', 'soleus', 'core'], stabilisers: ['anterior_deltoid', 'erector_spinae'] }, swaps: ['battle-ropes', 'incline-walk'] },
    { id: 'battle-ropes', name: 'Battle Ropes', muscle: 'conditioning', pattern: 'finisher', compound: true, equip: 'turf-ropes', busyOk: true, reps: '5×30s', rest: 45, cue: 'Athletic quarter-squat stance; upper-body wave demand varies with wave pattern.', anatomy: { primary: ['anterior_deltoid', 'lateral_deltoid', 'core'], secondary: ['biceps_brachii', 'brachioradialis', 'rectus_femoris', 'gluteus_maximus'], stabilisers: ['erector_spinae', 'obliques'] }, swaps: ['sled-push', 'incline-walk'] },
    { id: 'incline-walk', name: 'Incline Treadmill Walk', muscle: 'conditioning', pattern: 'finisher', compound: false, equip: 'cardio-treadmill', busyOk: true, reps: '10 min', rest: 0, cue: '10–12% incline at 4.5–5.0 km/h; keep upright posture without hanging off handrails.', anatomy: { primary: ['gluteus_maximus', 'rectus_femoris', 'vastus_lateralis', 'gastrocnemius', 'soleus'], secondary: ['hamstrings'], stabilisers: ['gluteus_medius', 'core'] }, swaps: ['sled-push', 'battle-ropes', 'stair-climber'] },
    { id: 'stair-climber', name: 'Stair Climber', muscle: 'conditioning', pattern: 'finisher', compound: false, equip: 'cardio-stair', busyOk: true, reps: '10 min', rest: 0, cue: 'Steady upright posture with full foot steps; avoid leaning heavily on the handrails.', anatomy: { primary: ['gluteus_maximus', 'rectus_femoris', 'vastus_lateralis', 'gastrocnemius', 'soleus'], secondary: ['hamstrings'], stabilisers: ['gluteus_medius', 'core'] }, swaps: ['incline-walk', 'air-bike'] },
    { id: 'air-bike', name: 'Air / Spin Bike Intervals', muscle: 'conditioning', pattern: 'finisher', compound: true, equip: 'cardio-bike', busyOk: true, reps: '6×30s', rest: 60, cue: 'Alternate hard 30s efforts with easy recovery spinning; keep breathing rhythmic.', anatomy: { primary: ['rectus_femoris', 'vastus_lateralis', 'gluteus_maximus'], secondary: ['hamstrings', 'gastrocnemius', 'anterior_deltoid'], stabilisers: ['core'] }, swaps: ['row-erg', 'incline-walk'] },
    { id: 'row-erg', name: 'Rowing Machine', muscle: 'conditioning', pattern: 'finisher', compound: true, equip: 'cardio-rower', busyOk: true, reps: '4×500m', rest: 60, cue: 'Drive legs first, hinge slightly, pull handle to lower ribs, then reverse smoothly.', anatomy: { primary: ['rectus_femoris', 'gluteus_maximus', 'latissimus_dorsi'], secondary: ['hamstrings', 'biceps_brachii', 'middle_trapezius'], stabilisers: ['erector_spinae', 'core'] }, swaps: ['air-bike', 'stair-climber'] },
  ],

  splits: {
    chest: { label: 'Chest', desc: 'Upper & mid/lower chest + pressing', muscles: ['chest', 'chest', 'chest', 'shoulders', 'triceps'] },
    shoulders: { label: 'Shoulders', desc: 'Front, side & rear delts', muscles: ['shoulders', 'shoulders', 'shoulders', 'shoulders', 'shoulders', 'core'] },
    arms: { label: 'Arms', desc: 'Biceps, brachialis & triceps', muscles: ['biceps', 'triceps', 'biceps', 'triceps', 'biceps', 'triceps'] },
    back: { label: 'Back', desc: 'Lats, mid-back, rear delts & biceps', muscles: ['back', 'back', 'back', 'back', 'shoulders', 'biceps'] },
    legs: { label: 'Legs', desc: 'Quads, hamstrings, glutes & calves', muscles: ['quads', 'quads', 'hamstrings', 'glutes', 'hamstrings', 'calves'] },
    cardio: { label: 'Cardio', desc: 'Conditioning deck, turf & core', muscles: ['conditioning', 'conditioning', 'conditioning', 'conditioning', 'core', 'core'] },
  },

  goals: {
    hypertrophy: { label: 'Hypertrophy', sets: 3, repRange: '8–12', rest: 90 },
    strength: { label: 'Strength', sets: 4, repRange: '5–8', rest: 150 },
    conditioning: { label: 'Cut / Tone', sets: 3, repRange: '12–15', rest: 60 },
  },

  sampleWorkouts: [
    {
      id: 'tpl-shoulders-1',
      name: 'Shoulders',
      split: 'shoulders',
      exercises: ['db-ohp', 'machine-lat-raise', 'db-lat-raise', 'rear-delt-fly', 'face-pull'],
    },
    {
      id: 'tpl-back-1',
      name: 'Back',
      split: 'back',
      exercises: ['lat-pulldown', 'pl-high-row-ex', 'seated-row', 'db-row', 'preacher-bench-curl'],
    },
    {
      id: 'tpl-legs-1',
      name: 'Legs',
      split: 'legs',
      exercises: ['leg-press', 'rdl', 'leg-ext', 'leg-curl', 'standing-calf-raise'],
    },
  ],
};
