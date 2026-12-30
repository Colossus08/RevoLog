// Revo Fitness — Hoppers Crossing default catalog & workout templates
// Public listings don't publish every exact model, so everything is editable in-app under "My Gym".

window.REVO_DATA = {
  gym: {
    id: 'hoppers-crossing',
    name: 'Revo Fitness — Hoppers Crossing',
    address: 'Tenancy 2 / 57-69 Forsyth Rd, Hoppers Crossing VIC',
    area: '1,900 m²',
    unit: 'kg',
  },

  zones: [
    { id: 'racks', name: 'Free Weights & Racks', short: 'Racks', color: '#a3e635' },
    { id: 'plate', name: 'Plate-Loaded', short: 'Plate', color: '#38bdf8' },
    { id: 'pin', name: 'Pin-Loaded', short: 'Pin', color: '#c084fc' },
    { id: 'cables', name: 'Cables', short: 'Cables', color: '#fb923c' },
    { id: 'turf', name: 'HIITFIT Turf', short: 'Turf', color: '#f43f5e' },
    { id: 'cardio', name: 'Cardio Deck', short: 'Cardio', color: '#2dd4bf' },
    { id: 'recovery', name: 'Studio & Recovery', short: 'Recovery', color: '#facc15' },
  ],

  equipment: [
    // Free Weights & Racks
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
    { id: 'pin-pec-fly', name: 'Pec Fly / Rear Delt', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 2, verified: true, defaultNote: 'Flip arms back for reverse fly.' },
    { id: 'pin-lat-pulldown', name: 'Lat Pulldown', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 2, verified: true, defaultNote: 'Wide bar or MAG grip; lock thighs tightly under pad.' },
    { id: 'pin-seated-row', name: 'Seated Row', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 2, verified: true, defaultNote: 'Pause at torso, control the stretch.' },
    { id: 'pin-leg-ext', name: 'Leg Extension', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 2, verified: true, defaultNote: 'Align knee joint with pivot bolt.' },
    { id: 'pin-leg-curl', name: 'Seated / Lying Leg Curl', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 2, verified: true, defaultNote: 'Keep hips pinned down.' },
    { id: 'pin-abductor', name: 'Hip Abductor / Adductor', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 1, verified: true, defaultNote: '' },
    { id: 'pin-bicep-tricep', name: 'Arm Curl / Tricep Machine', zone: 'pin', loadType: 'pin', barWeight: 0, step: 5, count: 1, verified: true, defaultNote: '' },

    // Cables
    { id: 'cable-station', name: 'Cable Crossover / Functional Trainer', zone: 'cables', loadType: 'pin', barWeight: 0, step: 2.5, count: 2, verified: true, defaultNote: 'Keep rope, D-handle, and straight bar attachments handy.' },

    // HIITFIT Turf
    { id: 'turf-sled', name: 'Prowler / Sled Track', zone: 'turf', loadType: 'plate', barWeight: 0, step: 10, count: 1, verified: true, defaultNote: 'Great 5–10 min conditioning finisher.' },
    { id: 'turf-ropes', name: 'Battle Ropes', zone: 'turf', loadType: 'bodyweight', barWeight: 0, step: 0, count: 1, verified: true, defaultNote: 'Intervals: 20–30s on, 30–40s off.' },
    { id: 'turf-kb', name: 'Kettlebells / Slam Balls / Plyo Box', zone: 'turf', loadType: 'dumbbell', barWeight: 0, step: 4, count: 1, verified: true, defaultNote: '' },

    // Cardio Deck
    { id: 'cardio-treadmill', name: 'Treadmill', zone: 'cardio', loadType: 'bodyweight', barWeight: 0, step: 0, count: 1, verified: true, defaultNote: 'Incline walk (10–12%, 4–5 km/h) for low-impact LISS.' },
    { id: 'cardio-stair', name: 'Stair Climber', zone: 'cardio', loadType: 'bodyweight', barWeight: 0, step: 0, count: 1, verified: true, defaultNote: '' },
    { id: 'cardio-bike', name: 'Air / Spin Bike', zone: 'cardio', loadType: 'bodyweight', barWeight: 0, step: 0, count: 1, verified: true, defaultNote: '' },
    { id: 'cardio-rower', name: 'Rowing Machine', zone: 'cardio', loadType: 'bodyweight', barWeight: 0, step: 0, count: 1, verified: true, defaultNote: '' },

    // Studio & Recovery
    { id: 'recovery-zone', name: 'Recovery Zone (Massage / Rollers)', zone: 'recovery', loadType: 'bodyweight', barWeight: 0, step: 0, count: 1, verified: true, defaultNote: 'Level Two — massage chairs, guns, foam rollers.' },
    { id: 'reformer', name: 'The Studio (Reformer Pilates)', zone: 'recovery', loadType: 'bodyweight', barWeight: 0, step: 0, count: 21, verified: true, defaultNote: '21 beds — check membership tier.' },
  ],

  exercises: [
    // Chest
    { id: 'barbell-bench', name: 'Barbell Bench Press', muscle: 'chest', pattern: 'push', compound: true, equip: 'squat-rack', busyOk: false, reps: '6–10', rest: 150, cue: 'Feet planted, slight arch, touch mid-lower chest.', swaps: ['db-bench', 'pl-flat-chest', 'pin-chest-press', 'smith-bench'] },
    { id: 'db-bench', name: 'Dumbbell Flat Press', muscle: 'chest', pattern: 'push', compound: true, equip: 'dumbbells', busyOk: true, reps: '8–12', rest: 120, cue: 'Slight elbow tuck (45°), full stretch at bottom.', swaps: ['barbell-bench', 'pl-flat-chest', 'pin-chest-press'] },
    { id: 'smith-bench', name: 'Smith Machine Incline Press', muscle: 'chest', pattern: 'push', compound: true, equip: 'smith-machine', busyOk: false, reps: '8–12', rest: 120, cue: 'Bench at 30°, bar path to upper chest.', swaps: ['db-incline', 'pl-incline-chest', 'barbell-bench'] },
    { id: 'db-incline', name: 'Incline Dumbbell Press', muscle: 'chest', pattern: 'push', compound: true, equip: 'dumbbells', busyOk: true, reps: '8–12', rest: 120, cue: '30° bench angle — control the lowering phase.', swaps: ['pl-incline-chest', 'smith-bench', 'pin-chest-press'] },
    { id: 'pl-incline-press', name: 'Plate-Loaded Incline Press', muscle: 'chest', pattern: 'push', compound: true, equip: 'pl-incline-chest', busyOk: false, reps: '8–12', rest: 120, cue: 'Squeeze at the top, keep shoulders down.', swaps: ['db-incline', 'smith-bench', 'pin-chest-press'] },
    { id: 'pl-flat-press', name: 'Plate-Loaded Chest Press', muscle: 'chest', pattern: 'push', compound: true, equip: 'pl-flat-chest', busyOk: false, reps: '8–12', rest: 120, cue: 'Drive through mid-chest without shrugging.', swaps: ['pin-chest-press', 'db-bench', 'barbell-bench'] },
    { id: 'pin-chest-press-ex', name: 'Pin-Loaded Chest Press', muscle: 'chest', pattern: 'push', compound: true, equip: 'pin-chest-press', busyOk: true, reps: '10–12', rest: 90, cue: 'Handles aligned with mid-chest; controlled tempo.', swaps: ['pl-flat-press', 'db-bench', 'pec-fly'] },
    { id: 'pec-fly', name: 'Pec Fly Machine', muscle: 'chest', pattern: 'push', compound: false, equip: 'pin-pec-fly', busyOk: true, reps: '12–15', rest: 75, cue: 'Soft bend in elbows, pause in the squeeze.', swaps: ['cable-fly'] },
    { id: 'cable-fly', name: 'Cable Chest Fly', muscle: 'chest', pattern: 'push', compound: false, equip: 'cable-station', busyOk: true, reps: '12–15', rest: 75, cue: 'Step forward into a staggered stance, hug a tree.', swaps: ['pec-fly'] },

    // Shoulders
    { id: 'ohp', name: 'Barbell Overhead Press', muscle: 'shoulders', pattern: 'push', compound: true, equip: 'squat-rack', busyOk: false, reps: '6–10', rest: 150, cue: 'Brace glutes & core, press bar straight overhead.', swaps: ['db-ohp', 'pin-shoulder-press-ex'] },
    { id: 'db-ohp', name: 'Seated Dumbbell Shoulder Press', muscle: 'shoulders', pattern: 'push', compound: true, equip: 'dumbbells', busyOk: true, reps: '8–12', rest: 120, cue: 'Bench at 75–80°, lower to ear level.', swaps: ['pin-shoulder-press-ex', 'ohp'] },
    { id: 'pin-shoulder-press-ex', name: 'Machine Shoulder Press', muscle: 'shoulders', pattern: 'push', compound: true, equip: 'pin-shoulder-press', busyOk: true, reps: '10–12', rest: 90, cue: 'Keep ribs down and elbows slightly forward.', swaps: ['db-ohp', 'ohp'] },
    { id: 'db-lat-raise', name: 'Dumbbell Lateral Raise', muscle: 'shoulders', pattern: 'push', compound: false, equip: 'dumbbells', busyOk: true, reps: '12–15', rest: 60, cue: 'Lead with elbows slightly forward in scapular plane.', swaps: ['cable-lat-raise'] },
    { id: 'cable-lat-raise', name: 'Cable Lateral Raise', muscle: 'shoulders', pattern: 'push', compound: false, equip: 'cable-station', busyOk: true, reps: '12–15', rest: 60, cue: 'Constant tension from the bottom; smooth reps.', swaps: ['db-lat-raise'] },
    { id: 'rear-delt-fly', name: 'Reverse Pec Deck (Rear Delt)', muscle: 'shoulders', pattern: 'pull', compound: false, equip: 'pin-pec-fly', busyOk: true, reps: '12–15', rest: 60, cue: 'Keep shoulders depressed, sweep arms wide.', swaps: ['face-pull'] },
    { id: 'face-pull', name: 'Cable Face Pull', muscle: 'shoulders', pattern: 'pull', compound: false, equip: 'cable-station', busyOk: true, reps: '12–15', rest: 60, cue: 'Pull rope toward forehead with thumbs pointing back.', swaps: ['rear-delt-fly'] },

    // Triceps
    { id: 'cable-pushdown', name: 'Cable Tricep Pushdown', muscle: 'triceps', pattern: 'push', compound: false, equip: 'cable-station', busyOk: true, reps: '10–15', rest: 60, cue: 'Pin elbows to ribs and extend fully.', swaps: ['oh-tricep-cable', 'dips'] },
    { id: 'oh-tricep-cable', name: 'Overhead Cable Tricep Ext.', muscle: 'triceps', pattern: 'push', compound: false, equip: 'cable-station', busyOk: true, reps: '10–15', rest: 60, cue: 'Big stretch on the long head behind your head.', swaps: ['cable-pushdown', 'skullcrusher'] },
    { id: 'skullcrusher', name: 'EZ-Bar Skullcrusher', muscle: 'triceps', pattern: 'push', compound: false, equip: 'fixed-barbell', busyOk: true, reps: '10–12', rest: 75, cue: 'Lower just behind the hairline for stretch.', swaps: ['oh-tricep-cable', 'cable-pushdown'] },
    { id: 'dips', name: 'Assisted / Weighted Dips', muscle: 'triceps', pattern: 'push', compound: true, equip: 'dip-pullup', busyOk: true, reps: '8–12', rest: 90, cue: 'Slight forward lean for chest, upright for triceps.', swaps: ['cable-pushdown', 'pin-chest-press-ex'] },

    // Back
    { id: 'lat-pulldown', name: 'Lat Pulldown', muscle: 'back', pattern: 'pull', compound: true, equip: 'pin-lat-pulldown', busyOk: true, reps: '8–12', rest: 90, cue: 'Drive elbows down to your sides, slight lean back.', swaps: ['pullups', 'pl-front-pd'] },
    { id: 'pl-front-pd', name: 'Plate-Loaded Front Pulldown', muscle: 'back', pattern: 'pull', compound: true, equip: 'pl-front-pulldown', busyOk: false, reps: '8–12', rest: 105, cue: 'Full stretch overhead, pull to upper chest.', swaps: ['lat-pulldown', 'pullups'] },
    { id: 'pullups', name: 'Pull-Ups / Chin-Ups', muscle: 'back', pattern: 'pull', compound: true, equip: 'dip-pullup', busyOk: true, reps: '6–10', rest: 120, cue: 'Chest to bar, full dead-hang at bottom.', swaps: ['lat-pulldown', 'pl-front-pd'] },
    { id: 'seated-row', name: 'Pin-Loaded Seated Row', muscle: 'back', pattern: 'pull', compound: true, equip: 'pin-seated-row', busyOk: true, reps: '10–12', rest: 90, cue: 'Let shoulder blades protract slightly, then squeeze.', swaps: ['pl-high-row-ex', 'db-row', 'cable-row'] },
    { id: 'pl-high-row-ex', name: 'Plate-Loaded High Row', muscle: 'back', pattern: 'pull', compound: true, equip: 'pl-high-row', busyOk: false, reps: '8–12', rest: 105, cue: 'Great upper back & lat bias; pause at peak.', swaps: ['seated-row', 'db-row'] },
    { id: 'db-row', name: 'One-Arm Dumbbell Row', muscle: 'back', pattern: 'pull', compound: true, equip: 'dumbbells', busyOk: true, reps: '8–12', rest: 90, cue: 'Pull elbow toward hip pocket, avoid twisting.', swaps: ['seated-row', 'pl-high-row-ex', 'cable-row'] },
    { id: 'cable-row', name: 'Seated Cable Row', muscle: 'back', pattern: 'pull', compound: true, equip: 'cable-station', busyOk: true, reps: '10–12', rest: 90, cue: 'Stay tall; avoid swinging your lower back.', swaps: ['seated-row', 'db-row'] },
    { id: 'bb-row', name: 'Barbell Bent-Over Row', muscle: 'back', pattern: 'pull', compound: true, equip: 'squat-rack', busyOk: false, reps: '6–10', rest: 120, cue: 'Hinge to ~45°, keep spine neutral, pull to belly.', swaps: ['db-row', 'seated-row', 'pl-high-row-ex'] },

    // Biceps
    { id: 'db-curl', name: 'Dumbbell Bicep Curl', muscle: 'biceps', pattern: 'pull', compound: false, equip: 'dumbbells', busyOk: true, reps: '10–12', rest: 60, cue: 'Supinate wrists smoothly; don’t swing.', swaps: ['ez-curl', 'cable-curl'] },
    { id: 'incline-db-curl', name: 'Incline Dumbbell Curl', muscle: 'biceps', pattern: 'pull', compound: false, equip: 'dumbbells', busyOk: true, reps: '10–12', rest: 60, cue: 'Bench at 45–60° for deep bicep stretch.', swaps: ['cable-curl', 'db-curl'] },
    { id: 'hammer-curl', name: 'Dumbbell Hammer Curl', muscle: 'biceps', pattern: 'pull', compound: false, equip: 'dumbbells', busyOk: true, reps: '10–12', rest: 60, cue: 'Neutral grip to target brachialis & forearms.', swaps: ['cable-curl', 'ez-curl'] },
    { id: 'ez-curl', name: 'EZ-Bar Curl', muscle: 'biceps', pattern: 'pull', compound: false, equip: 'fixed-barbell', busyOk: true, reps: '10–12', rest: 60, cue: 'Control the eccentric for 2 seconds.', swaps: ['db-curl', 'cable-curl'] },
    { id: 'cable-curl', name: 'Cable Bicep Curl', muscle: 'biceps', pattern: 'pull', compound: false, equip: 'cable-station', busyOk: true, reps: '12–15', rest: 60, cue: 'Keep elbows slightly forward of torso.', swaps: ['db-curl', 'ez-curl'] },

    // Quads
    { id: 'back-squat', name: 'Barbell Back Squat', muscle: 'quads', pattern: 'legs', compound: true, equip: 'squat-rack', busyOk: false, reps: '5–8', rest: 180, cue: 'Big brace, knees track over toes, hit depth.', swaps: ['leg-press', 'v-squat', 'smith-squat'] },
    { id: 'smith-squat', name: 'Smith Machine Squat', muscle: 'quads', pattern: 'legs', compound: true, equip: 'smith-machine', busyOk: false, reps: '8–12', rest: 120, cue: 'Feet slightly forward for extra quad focus.', swaps: ['v-squat', 'leg-press', 'back-squat'] },
    { id: 'v-squat', name: 'V-Squat / Hack Squat', muscle: 'quads', pattern: 'legs', compound: true, equip: 'pl-v-squat', busyOk: false, reps: '8–12', rest: 150, cue: 'Keep lower back glued to the pad.', swaps: ['leg-press', 'smith-squat', 'back-squat'] },
    { id: 'leg-press', name: 'Plate-Loaded Leg Press', muscle: 'quads', pattern: 'legs', compound: true, equip: 'pl-leg-press', busyOk: false, reps: '8–12', rest: 120, cue: 'Stop just before your lower back lifts off the seat.', swaps: ['v-squat', 'back-squat', 'bulgarian-split'] },
    { id: 'bulgarian-split', name: 'Bulgarian Split Squat', muscle: 'quads', pattern: 'legs', compound: true, equip: 'dumbbells', busyOk: true, reps: '8–12', rest: 90, cue: 'Slight torso lean for glutes; upright for quads.', swaps: ['db-lunge', 'leg-press'] },
    { id: 'db-lunge', name: 'Dumbbell Walking Lunge', muscle: 'quads', pattern: 'legs', compound: true, equip: 'dumbbells', busyOk: true, reps: '10–12', rest: 90, cue: 'Soft knee touch, drive through front heel.', swaps: ['bulgarian-split', 'leg-press'] },
    { id: 'leg-ext', name: 'Leg Extension', muscle: 'quads', pattern: 'legs', compound: false, equip: 'pin-leg-ext', busyOk: true, reps: '12–15', rest: 75, cue: 'Hold 1s at full lockout, control the drop.', swaps: ['bulgarian-split'] },

    // Hamstrings & Glutes
    { id: 'rdl', name: 'Barbell Romanian Deadlift', muscle: 'hamstrings', pattern: 'legs', compound: true, equip: 'squat-rack', busyOk: false, reps: '6–10', rest: 150, cue: 'Push hips straight back, keep bar close to legs.', swaps: ['db-rdl', 'leg-curl'] },
    { id: 'db-rdl', name: 'Dumbbell RDL', muscle: 'hamstrings', pattern: 'legs', compound: true, equip: 'dumbbells', busyOk: true, reps: '8–12', rest: 105, cue: 'Stop when hips stop traveling back.', swaps: ['rdl', 'leg-curl'] },
    { id: 'leg-curl', name: 'Seated / Lying Leg Curl', muscle: 'hamstrings', pattern: 'legs', compound: false, equip: 'pin-leg-curl', busyOk: true, reps: '10–15', rest: 75, cue: 'Full stretch at top, squeeze hard at bottom.', swaps: ['db-rdl'] },
    { id: 'hip-thrust', name: 'Hip Thrust Machine', muscle: 'glutes', pattern: 'legs', compound: true, equip: 'pl-hip-thrust', busyOk: false, reps: '8–12', rest: 120, cue: 'Tuck chin slightly, full glute lockout at top.', swaps: ['abductor', 'db-rdl'] },
    { id: 'abductor', name: 'Hip Abductor Machine', muscle: 'glutes', pattern: 'legs', compound: false, equip: 'pin-abductor', busyOk: true, reps: '12–15', rest: 60, cue: 'Lean slightly forward for upper glute focus.', swaps: ['hip-thrust'] },
    { id: 'calf-raise', name: 'Machine Calf Raise', muscle: 'calves', pattern: 'legs', compound: false, equip: 'pl-calf-raise', busyOk: true, reps: '12–16', rest: 60, cue: '2s pause in the deep stretch on every rep.', swaps: [] },

    // Core & Finishers
    { id: 'cable-crunch', name: 'Cable Rope Crunch', muscle: 'core', pattern: 'core', compound: false, equip: 'cable-station', busyOk: true, reps: '12–15', rest: 60, cue: 'Round your spine toward your hips; don’t pull with arms.', swaps: ['hanging-knee'] },
    { id: 'hanging-knee', name: 'Hanging Knee / Leg Raise', muscle: 'core', pattern: 'core', compound: false, equip: 'dip-pullup', busyOk: true, reps: '10–15', rest: 60, cue: 'Tilt pelvis up at the top.', swaps: ['cable-crunch'] },
    { id: 'sled-push', name: 'Sled Push (HIITFIT)', muscle: 'conditioning', pattern: 'finisher', compound: true, equip: 'turf-sled', busyOk: true, reps: '4×20m', rest: 60, cue: 'Drive knees high, low forward lean.', swaps: ['battle-ropes', 'incline-walk'] },
    { id: 'battle-ropes', name: 'Battle Ropes (HIITFIT)', muscle: 'conditioning', pattern: 'finisher', compound: true, equip: 'turf-ropes', busyOk: true, reps: '5×30s', rest: 45, cue: 'Stay in an athletic quarter-squat, alternate waves.', swaps: ['sled-push', 'incline-walk'] },
    { id: 'incline-walk', name: 'Incline Treadmill Walk', muscle: 'conditioning', pattern: 'finisher', compound: false, equip: 'cardio-treadmill', busyOk: true, reps: '10 min', rest: 0, cue: '10–12% incline at 4.5–5.0 km/h.', swaps: ['sled-push', 'battle-ropes'] },
  ],

  splits: {
    push: { label: 'Push', desc: 'Chest, shoulders & triceps', muscles: ['chest', 'chest', 'shoulders', 'shoulders', 'triceps', 'triceps'] },
    pull: { label: 'Pull', desc: 'Back, rear delts & biceps', muscles: ['back', 'back', 'back', 'shoulders', 'biceps', 'biceps'] },
    legs: { label: 'Legs', desc: 'Quads, hamstrings, glutes & calves', muscles: ['quads', 'quads', 'hamstrings', 'glutes', 'hamstrings', 'calves'] },
    upper: { label: 'Upper', desc: 'Chest, back, shoulders & arms', muscles: ['chest', 'back', 'chest', 'back', 'shoulders', 'biceps', 'triceps'] },
    lower: { label: 'Lower', desc: 'Quads, hams, glutes, calves & core', muscles: ['quads', 'hamstrings', 'quads', 'glutes', 'calves', 'core'] },
    full: { label: 'Full Body', desc: 'Hit everything in one session', muscles: ['quads', 'chest', 'back', 'hamstrings', 'shoulders', 'core'] },
  },

  goals: {
    hypertrophy: { label: 'Hypertrophy', sets: 3, repRange: '8–12', rest: 90 },
    strength: { label: 'Strength', sets: 4, repRange: '5–8', rest: 150 },
    conditioning: { label: 'Cut / Tone', sets: 3, repRange: '12–15', rest: 60 },
  },

  sampleWorkouts: [
    {
      id: 'tpl-push-hc',
      name: 'Revo Push A',
      split: 'push',
      exercises: ['db-incline', 'pl-flat-press', 'pec-fly', 'db-lat-raise', 'cable-pushdown'],
    },
    {
      id: 'tpl-pull-hc',
      name: 'Revo Pull A',
      split: 'pull',
      exercises: ['lat-pulldown', 'pl-high-row-ex', 'seated-row', 'rear-delt-fly', 'incline-db-curl'],
    },
    {
      id: 'tpl-legs-hc',
      name: 'Revo Legs A',
      split: 'legs',
      exercises: ['leg-press', 'rdl', 'leg-ext', 'leg-curl', 'calf-raise'],
    },
  ],
};
