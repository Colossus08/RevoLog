/* RevoLog — Practical Exercise Companion Guides
 * For every exercise:
 *   feel     -> "Where you should feel it" (plain-English expected sensation)
 *   steps    -> 3–4 short technique steps
 *   mistakes -> 2–3 common mistakes to avoid
 */
(function () {
  'use strict';

  const GUIDES = {
    // Chest
    'barbell-bench': {
      feel: 'Across the middle of your chest, with helping effort from your front shoulders and triceps.',
      steps: ['Lie back with feet planted and shoulder blades pulled slightly back and down.', 'Grip the bar so wrists stay straight and lower it smoothly to mid-lower chest.', 'Press up and slightly back without lifting your hips off the bench.'],
      mistakes: ['Bouncing the bar off your chest.', 'Flaring elbows straight out or losing wrist alignment.', 'Lifting feet or hips to heave the weight.'],
    },
    'db-bench': {
      feel: 'Mid-chest stretch at the bottom and steady effort through the chest as you press up.',
      steps: ['Set feet flat, shoulder blades tucked back against the bench.', 'Lower dumbbells with elbows comfortably angled until you feel a mild chest stretch.', 'Press up smoothly without clanging the weights together.'],
      mistakes: ['Dropping too deep into shoulder discomfort.', 'Letting shoulders roll forward at the top.', 'Using momentum to bounce out of the bottom.'],
    },
    'smith-bench': {
      feel: 'Upper chest just below the collarbones, assisted by front shoulders and triceps.',
      steps: ['Set the bench at ~30° so the bar lands near your upper chest.', 'Lower under control with wrists stacked over elbows.', 'Press up steadily while keeping your upper back pinned to the pad.'],
      mistakes: ['Setting the bench too upright (turns it into a shoulder press).', 'Not setting the safety stops.', 'Shrugging shoulders toward your ears.'],
    },
    'db-incline': {
      feel: 'Mainly in your upper chest, with front shoulders and triceps assisting.',
      steps: ['Set the bench to ~30° and plant both feet firmly.', 'Lower dumbbells smoothly to upper-chest level with elbows slightly tucked.', 'Press up and slightly inward until arms are nearly extended.'],
      mistakes: ['Using a steep 45–60° angle that shifts work mostly to shoulders.', 'Arching lower back excessively.', 'Short, rushed half-reps.'],
    },
    'pl-incline-press': {
      feel: 'Upper chest driving the converging arms, with lighter front-shoulder and tricep help.',
      steps: ['Adjust seat so handles line up around upper-chest height.', 'Keep shoulder blades down and head resting neutrally.', 'Press forward smoothly and pause briefly before returning under control.'],
      mistakes: ['Seat too low or too high causing awkward shoulder angles.', 'Letting the weight stack/arms slam back.', 'Lifting upper back off the pad to finish reps.'],
    },
    'pl-flat-press': {
      feel: 'Across the center of your chest, plus triceps near the top of the press.',
      steps: ['Adjust seat height so handles align with mid-chest.', 'Brace your feet and keep shoulder blades pressed into the backrest.', 'Drive handles forward smoothly and control the return.'],
      mistakes: ['Shrugging shoulders upward while pressing.', 'Pushing unevenly with one side.', 'Stopping far short of a comfortable stretch.'],
    },
    'pin-chest-press-ex': {
      feel: 'Mid-chest working steadily through the push, with front shoulders and triceps assisting.',
      steps: ['Set seat so handles sit in line with the middle of your chest.', 'Press forward with controlled tempo until arms are almost straight.', 'Lower back slowly until just before the stack touches down.'],
      mistakes: ['Letting the weight pin slam between reps.', 'Elbows flaring up higher than shoulders.', 'Rushing the lowering phase.'],
    },
    'pec-fly': {
      feel: 'Mainly across the chest as your arms sweep together — very little tricep burn.',
      steps: ['Set seat so handles align near chest height and keep a soft bend in elbows.', 'Keep shoulder blades back against the pad.', 'Bring arms together in front of your chest, then open slowly to a comfortable stretch.'],
      mistakes: ['Bending and straightening elbows (turns it into a press).', 'Letting shoulders roll forward at the squeeze.', 'Swinging arms back past comfortable shoulder range.'],
    },
    'cable-fly': {
      feel: 'Constant tension across the chest, especially as your hands move closer together.',
      steps: ['Take a staggered stance with handles at roughly chest height.', 'Keep a slight, fixed elbow bend throughout the rep.', 'Sweep hands smoothly in front of your chest, then return under control.'],
      mistakes: ['Leaning far forward to use body weight.', 'Turning the fly into a pressing motion.', 'Letting cables yank your shoulders back.'],
    },

    // Shoulders
    'ohp': {
      feel: 'Front and side of your shoulders, with triceps assisting overhead and core bracing.',
      steps: ['Stand tall with bar resting on upper chest/front shoulders, hands just outside shoulders.', 'Brace glutes and abs, then press the bar straight upward.', 'Lower with control back to upper chest before the next rep.'],
      mistakes: ['Leaning way back and turning it into an incline press.', 'Flaring ribs instead of bracing your trunk.', 'Not controlling the descent.'],
    },
    'db-ohp': {
      feel: 'Front and side shoulders working smoothly, supported by triceps near lockout.',
      steps: ['Set bench to ~75–80° with feet flat on the floor.', 'Start dumbbells near ear/chin level with elbows slightly forward.', 'Press overhead without arching your lower back, then lower slowly.'],
      mistakes: ['Banging weights loudly at the top.', 'Dropping weights too fast past your ears.', 'Arching lower back off the backrest.'],
    },
    'pin-shoulder-press-ex': {
      feel: 'Front and outer shoulders pushing overhead, with triceps helping finish the rep.',
      steps: ['Adjust seat so handles begin around ear or chin level.', 'Keep ribs down and press upward smoothly.', 'Lower under control without letting the stack slam.'],
      mistakes: ['Starting with handles too low if it causes shoulder pinching.', 'Shrugging traps excessively.', 'Half-repping with too much weight.'],
    },
    'db-lat-raise': {
      feel: 'Mainly around the outer portion of your shoulders, rather than your neck or lower back.',
      steps: ['Stand upright with dumbbells by your sides and a slight elbow bend.', 'Raise arms out and slightly forward (scapular plane) to roughly shoulder height.', 'Pause briefly and lower slowly with control.'],
      mistakes: ['Swinging your torso or hips for momentum.', 'Shrugging shoulders up toward your ears.', 'Picking weights too heavy to control.'],
    },
    'machine-lat-raise': {
      feel: 'Focused effort right along the outer shoulders (side delts) with very little swinging.',
      steps: ['Adjust seat so your shoulder joints line up cleanly with the machine pivots.', 'Rest forearms/elbows gently against the pads and keep shoulders depressed.', 'Raise arms out to roughly shoulder height, pause briefly, and lower slowly.'],
      mistakes: ['Seat set too low or high, shifting work to upper traps.', 'Shrugging shoulders upward during the lift.', 'Letting the weight stack slam between reps.'],
    },
    'cable-lat-raise': {
      feel: 'Steady tension on the outer shoulder from the very start of the lift.',
      steps: ['Set pulley low beside your hip and hold the handle across your body.', 'Raise your arm out slightly forward to around shoulder height.', 'Lower smoothly back down without letting the stack drop.'],
      mistakes: ['Rotating your torso to pull the cable up.', 'Shrugging the trap instead of lifting the arm.', 'Rushing the lowering phase.'],
    },
    'rear-delt-fly': {
      feel: 'Back of your shoulders and the area between your shoulder blades.',
      steps: ['Face the pad with chest supported and arms straight forward with a soft elbow bend.', 'Keep shoulders down away from your ears.', 'Sweep arms wide backward, then return slowly under control.'],
      mistakes: ['Shrugging up to use upper traps.', 'Squeezing elbows bent to turn it into a row.', 'Swinging chest off the pad.'],
    },
    'face-pull': {
      feel: 'Back of your shoulders and upper-back muscles between the shoulder blades.',
      steps: ['Set a high pulley with a rope attachment and step back for light tension.', 'Pull the rope toward your forehead while guiding hands outward and back.', 'Control the return without letting shoulders slump forward.'],
      mistakes: ['Using heavy weight and leaning backward.', 'Pulling low toward your chest like a row.', 'Keeping hands close instead of rotating back.'],
    },

    // Triceps
    'cable-pushdown': {
      feel: 'Back of your upper arms (triceps) tightening as your elbows straighten.',
      steps: ['Set a high pulley and hold the rope or bar with elbows pinned near your sides.', 'Extend your forearms downward until arms are nearly straight.', 'Return slowly until elbows reach ~90° without shoulders rolling forward.'],
      mistakes: ['Letting elbows drift forward or flare out wide.', 'Using body weight to push the stack down.', 'Swinging through fast partial reps.'],
    },
    'oh-tricep-cable': {
      feel: 'Deep stretch and effort along the back of your upper arms (long head of triceps).',
      steps: ['Face away from the pulley with elbows bent beside your head.', 'Keep upper arms steady and extend forearms forward/upward.', 'Lower slowly until you feel a controlled stretch behind your head.'],
      mistakes: ['Arching your lower back heavily.', 'Flaring elbows far out to the sides.', 'Dropping weights sharply into the stretch.'],
    },
    'skullcrusher': {
      feel: 'Back of both upper arms working steadily to straighten your elbows.',
      steps: ['Lie flat holding the EZ bar straight above your chest/shoulders.', 'Bend at the elbows to lower the bar with control near or just behind your forehead.', 'Extend back up smoothly while keeping upper arms stable.'],
      mistakes: ['Letting upper arms swing way forward/back.', 'Choosing a load that irritates elbows.', 'Lowering too fast toward your face.'],
    },
    'dips': {
      feel: 'Back of upper arms when upright; more lower chest as you lean slightly forward.',
      steps: ['Grip bars securely with shoulders packed down (avoid shrugging).', 'Lower smoothly until elbows reach roughly 90° or a comfortable stretch.', 'Press back up cleanly without slamming into lockout.'],
      mistakes: ['Dropping too deep if it causes front-shoulder discomfort.', 'Shrugging ears down toward shoulders.', 'Swinging legs for momentum.'],
    },

    // Back
    'lat-pulldown': {
      feel: 'Sides of your upper back and around your lats, with lighter bicep help.',
      steps: ['Lock thighs snugly under the pad and start with a controlled overhead reach.', 'Pull the bar down toward your upper chest while driving elbows down to your sides.', 'Control the bar all the way back up without slumping.'],
      mistakes: ['Leaning far back and turning it into a row.', 'Yanking the bar down with momentum.', 'Letting the weight yank your shoulders up fast.'],
    },
    'pl-front-pd': {
      feel: 'Outer edges of your back (lats) pulling downward, with biceps assisting.',
      steps: ['Adjust thigh pad tightly and grab handles overhead.', 'Drive elbows down toward your sides with chest lifted slightly.', 'Return smoothly to a controlled stretch at the top.'],
      mistakes: ['Using excessive lean-back to move heavier plates.', 'Stopping reps halfway down or up.', 'Shrugging shoulders during the pull.'],
    },
    'pullups': {
      feel: 'Sides of your back (lats) and upper back, with noticeable bicep/forearm work.',
      steps: ['Start from a controlled hang with shoulders engaged.', 'Pull your chest toward the bar by driving elbows down.', 'Lower slowly under control between every rep.'],
      mistakes: ['Kicking or swinging legs to get up.', 'Doing only tiny top-half reps.', 'Dropping straight down instead of lowering smoothly.'],
    },
    'seated-row': {
      feel: 'Middle of your upper back and sides of your back (lats), assisted by rear shoulders and biceps.',
      steps: ['Sit tall with chest against the pad or feet braced firmly.', 'Allow shoulders to reach slightly forward, then pull elbows back past your torso.', 'Pause briefly, then return slowly under control.'],
      mistakes: ['Swinging your lower back to heave the stack.', 'Shrugging shoulders up during the pull.', 'Rushing the return so the stack bangs down.'],
    },
    'pl-high-row-ex': {
      feel: 'Upper back and outer lats pulling down and back along the machine arc.',
      steps: ['Set seat and chest pad so your chest feels firmly braced.', 'Pull handles down and back toward lower ribs.', 'Control the return to a comfortable stretch without losing posture.'],
      mistakes: ['Lifting chest off the pad to yank the weight.', 'Pulling unevenly side to side.', 'Shortening the stretch at the top.'],
    },
    'db-row': {
      feel: 'One side of your back (lat and mid-back), with your core preventing twisting.',
      steps: ['Brace hand and knee on a bench with a flat, neutral back.', 'Pull the dumbbell smoothly back toward your hip pocket.', 'Lower straight down under control to a mild stretch.'],
      mistakes: ['Twisting your torso open to heave the dumbbell.', 'Shrugging the working shoulder.', 'Yanking with only your arm instead of driving the elbow back.'],
    },
    'cable-row': {
      feel: 'Sides of your back (lats) and between your shoulder blades.',
      steps: ['Sit tall on the low-pulley row with slight knee bend and stable trunk.', 'Pull handle toward your lower ribs while drawing shoulder blades back.', 'Return under control without rounding heavily through the lower back.'],
      mistakes: ['Rocking backward and forward like a pendulum.', 'Shrugging up to pull with the neck/traps.', 'Hunching shoulders forward at the start.'],
    },
    'bb-row': {
      feel: 'Broad effort across your mid-back and lats, with lower back and legs holding posture.',
      steps: ['Hinge forward at the hips with a neutral spine and soft knees.', 'Pull the bar smoothly toward your lower ribs/abdomen.', 'Lower under control without bouncing or rounding your back.'],
      mistakes: ['Standing nearly upright to jerk the weight up.', 'Rounding the lower back under load.', 'Using heavy body English on every rep.'],
    },

    // Biceps & Forearms
    'db-curl': {
      feel: 'Front of your upper arms (biceps) working smoothly as you bend your elbows.',
      steps: ['Stand tall with elbows tucked near your sides.', 'Curl weights up while turning palms upward.', 'Lower slowly under control all the way down.'],
      mistakes: ['Swinging your back or hips.', 'Letting elbows shoot far forward.', 'Dropping weights fast instead of controlling the descent.'],
    },
    'incline-db-curl': {
      feel: 'Front of your upper arms, especially a strong stretch near the bottom.',
      steps: ['Set bench to ~45–60° and let arms hang straight down beside your torso.', 'Curl dumbbells upward without letting elbows swing forward.', 'Lower slowly back to the starting stretch.'],
      mistakes: ['Pushing shoulders off the bench to finish reps.', 'Using too much weight and losing the stretch.', 'Straightening wrists awkwardly.'],
    },
    'hammer-curl': {
      feel: 'Outer/upper forearm and the side of your upper arm (brachialis & brachioradialis).',
      steps: ['Hold dumbbells with palms facing each other (neutral grip).', 'Keep elbows quiet beside your ribs and curl straight up.', 'Lower slowly under control to full length.'],
      mistakes: ['Swinging shoulders or hips for momentum.', 'Twisting palms up (turns it into a standard curl).', 'Bouncing out of the bottom.'],
    },
    'ez-curl': {
      feel: 'Front of your upper arms with a comfortable wrist angle.',
      steps: ['Grip the angled curves of the EZ bar standing tall.', 'Curl upward smoothly keeping elbows close to sides.', 'Take ~2 seconds to lower back down.'],
      mistakes: ['Leaning back at the top of every rep.', 'Cutting off the bottom third of the rep.', 'Letting wrists bend backward.'],
    },
    'cable-curl': {
      feel: 'Steady tension on the front of your upper arms throughout the whole rep.',
      steps: ['Attach a handle to a low pulley and step back slightly for tension.', 'Keep elbows pinned beside torso and curl upward smoothly.', 'Control the lowering without letting the stack slam.'],
      mistakes: ['Swinging torso backward.', 'Standing too close so there is no bottom tension.', 'Rushing through reps.'],
    },

    // Quads & Legs
    'back-squat': {
      feel: 'Front of your thighs (quads) and glutes, with core bracing your torso.',
      steps: ['Unrack carefully, plant feet shoulder-width with toes slightly out.', 'Brace your trunk and lower with knees tracking over toes to a comfortable depth.', 'Drive evenly through full feet back to standing.'],
      mistakes: ['Letting knees cave sharply inward.', 'Rounding your lower back at the bottom.', 'Dropping too fast without control.'],
    },
    'smith-squat': {
      feel: 'Mainly front of your thighs and glutes along the guided bar path.',
      steps: ['Set safety stops first and step feet slightly forward of the bar.', 'Lower smoothly with chest up and torso stable.', 'Press up steadily through the mid-foot.'],
      mistakes: ['Forgetting to set the safety stops.', 'Standing directly underneath if it cramps your knees/hips.', 'Cutting reps short under overly heavy weight.'],
    },
    'v-squat': {
      feel: 'Front of your thighs and glutes working hard through the guided squat path.',
      steps: ['Keep upper back and hips resting comfortably against the pad.', 'Lower under control until knees bend deeply without hips tucking under.', 'Drive through full feet to stand back up smoothly.'],
      mistakes: ['Letting heels lift off the platform.', 'Lower back rounding off the pad at the bottom.', 'Slamming knees straight into hard lockout.'],
    },
    'leg-press': {
      feel: 'Front of your thighs and glutes pushing the sled steadily.',
      steps: ['Place feet solidly on the plate with lower back settled against the seat.', 'Lower the sled smoothly until knees bend deeply without your pelvis curling up.', 'Press back up smoothly, stopping just shy of aggressive knee lockout.'],
      mistakes: ['Locking knees out forcefully under heavy load.', 'Letting hips/tailbone lift off the seat.', 'Bouncing out of the bottom of the rep.'],
    },
    'bulgarian-split': {
      feel: 'Front thigh and glute of the working front leg (more glute if hinged slightly forward).',
      steps: ['Rest rear laces lightly on a bench and step the front foot forward.', 'Lower straight down under control keeping front knee aligned over toes.', 'Drive smoothly through the front foot back to the top.'],
      mistakes: ['Pushing heavily off the back foot.', 'Front knee wobbling inward.', 'Rushing balance instead of lowering steadily.'],
    },
    'db-lunge': {
      feel: 'Front thighs and glutes on every step, with hips steadying your balance.',
      steps: ['Step forward cleanly into a controlled bend with torso tall.', 'Lightly tap or hover the back knee near the floor.', 'Drive smoothly through the front foot into the next step.'],
      mistakes: ['Stepping too narrow like a tightrope (wobbly).', 'Slamming the back knee into the floor.', 'Rushing steps with poor balance.'],
    },
    'leg-ext': {
      feel: 'Front of your thighs (quads) tightening as your lower legs straighten.',
      steps: ['Align your knee joint with the machine pivot bolt and adjust ankle pad.', 'Extend both lower legs smoothly to near-straight.', 'Pause briefly and lower slowly under control.'],
      mistakes: ['Using jerky swings to kick the pad up.', 'Hips sliding up off the seat.', 'Slamming the weight stack back down.'],
    },

    // Hamstrings, Glutes & Calves
    'rdl': {
      feel: 'Strong stretch and effort along the back of your thighs (hamstrings) and glutes.',
      steps: ['Keep knees softly bent and bar close to your thighs.', 'Push hips straight back while keeping your spine neutral.', 'Stop once hips stop moving back, then drive hips forward to stand.'],
      mistakes: ['Forcing the bar to the floor by rounding your lower back.', 'Letting the bar drift away from your legs.', 'Bending knees into a squat instead of hinging.'],
    },
    'db-rdl': {
      feel: 'Back of your thighs and glutes lengthening as hips glide back.',
      steps: ['Hold dumbbells close along your thighs with soft knees.', 'Hinge hips smoothly backward with a neutral back.', 'Reverse the movement by squeezing glutes to stand tall.'],
      mistakes: ['Looking far upward and straining your neck.', 'Rounding your back to reach lower.', 'Dropping dumbbells away from your legs.'],
    },
    'leg-curl': {
      feel: 'Back of your thighs (hamstrings) tightening as your heels curl toward your hips.',
      steps: ['Align your knees with the machine pivot and secure the pad snugly.', 'Keep hips pressed down and curl heels smoothly underneath you.', 'Return slowly to a controlled stretch.'],
      mistakes: ['Lifting hips off the pad to heave extra weight.', 'Rushing reps with momentum.', 'Cutting off the straight-leg stretch.'],
    },
    'hip-thrust': {
      feel: 'Mainly in your glutes as your hips rise to level, with light hamstring support.',
      steps: ['Rest upper back firmly on the pad and plant feet comfortably.', 'Drive hips upward until thighs and torso align straight.', 'Lower smoothly with control rather than dropping straight down.'],
      mistakes: ['Overarching your lower back at the top.', 'Pushing mostly through toes (heels lifting).', 'Bouncing aggressively off the bottom.'],
    },
    'abductor': {
      feel: 'Outer edges of your hips and upper glutes pressing outward against the pads.',
      steps: ['Sit firmly against the backrest with outer thighs touching the pads.', 'Press knees smoothly outward to a comfortable end range.', 'Return slowly without letting the stack bang closed.'],
      mistakes: ['Jerking your torso forward/back for momentum.', 'Using way too much weight with tiny movement.', 'Slamming the pads back together.'],
    },
    'preacher-bench-curl': {
      feel: 'Strong focused effort along the front of your upper arms (biceps) with zero body swing.',
      steps: ['Adjust seat so the back of your upper arms rest flat along the angled pad.', 'Lower the bar or dumbbells smoothly until arms are nearly straight.', 'Curl back up cleanly while keeping elbows pressed to the pad.'],
      mistakes: ['Lifting elbows off the pad to cheat the weight up.', 'Dropping rapidly into full elbow extension under heavy load.', 'Standing up out of the seat during the curl.'],
    },
    'converging-chest-press-ex': {
      feel: 'Steady effort across the middle of your chest, with front shoulders and triceps assisting.',
      steps: ['Adjust seat so the red-tipped handles align with your mid-chest.', 'Keep shoulder blades pressed gently back against the tall backrest.', 'Press forward along the arc and return slowly without slamming the stack.'],
      mistakes: ['Shrugging shoulders upward during the press.', 'Lifting upper back off the pad to finish reps.', 'Rushing the lowering phase.'],
    },
    'standing-calf-raise': {
      feel: 'Strong stretch and tightening along the upper back of your lower legs (gastrocnemius).',
      steps: ['Place balls of your feet on the platform edge with shoulder pads resting squarely.', 'Keep knees nearly straight and lower heels slowly to a 1–2s stretch.', 'Drive straight up onto the balls of your feet and pause briefly.'],
      mistakes: ['Bending knees heavily (shifts load off gastrocnemius).', 'Bouncing quickly out of the bottom.', 'Using tiny partial reps with no stretch.'],
    },
    'calf-raise': {
      feel: 'Back of your lower legs (calves) stretching at the bottom and tightening at the top.',
      steps: ['Place balls of feet solidly on the platform edge.', 'Lower heels smoothly to a 1–2s stretch at the bottom.', 'Press up steadily through the balls of your feet and pause briefly.'],
      mistakes: ['Bouncing rapidly at the bottom.', 'Using tiny half-reps with no stretch.', 'Letting ankles roll outward.'],
    },

    // Core & Conditioning
    'cable-crunch': {
      feel: 'Front of your midsection (abs) curling together — not your arms or lower back.',
      steps: ['Kneel below a high pulley holding the rope beside your head.', 'Curl your ribcage down toward your hips by flexing your spine.', 'Return slowly until abs feel lightly stretched.'],
      mistakes: ['Simply bowing/hinging at the hips with a flat back.', 'Pulling downward with your arms.', 'Sitting hips straight back to the heels.'],
    },
    'hanging-knee': {
      feel: 'Front of your hips (hip flexors) lifting the legs, plus abs when you curl your pelvis up.',
      steps: ['Hang steadily without swinging your body.', 'Raise knees or legs smoothly up, curling your pelvis slightly upward at the top.', 'Lower slowly under control to stop momentum.'],
      mistakes: ['Swinging like a pendulum.', 'Only flicking feet up without pelvic control.', 'Dropping straight down fast.'],
    },
    'sled-push': {
      feel: 'Front of your thighs, glutes, calves, and fast breathing/conditioning effort.',
      steps: ['Lean forward with arms locked solidly onto the poles.', 'Drive knees forward in steady, short, powerful steps.', 'Keep your back flat and head neutral.'],
      mistakes: ['Rounding your lower back while straining.', 'Taking overly long slippery strides.', 'Bending elbows and losing power transfer.'],
    },
    'battle-ropes': {
      feel: 'Shoulders, forearms, core bracing, and heart-rate conditioning effort.',
      steps: ['Stand in a comfortable quarter-squat with chest up.', 'Generate alternating or double waves with steady rhythmic arms.', 'Keep your hips quiet and breathe continuously.'],
      mistakes: ['Standing stiff-legged and twisting your lower back.', 'Holding your breath during intervals.', 'Using only wrists instead of shoulder-driven waves.'],
    },
    'incline-walk': {
      feel: 'Steady effort in glutes, thighs, and calves with low-impact cardio fatigue.',
      steps: ['Set incline around 10–12% and a steady brisk pace (4.5–5.0 km/h).', 'Walk tall swinging arms naturally without hanging off handrails.', 'Maintain even breathing and smooth heel-to-toe strides.'],
      mistakes: ['Gripping the front bar and leaning way back (cuts the incline effect).', 'Starting too fast and losing posture.', 'Looking straight down at your feet.'],
    },
    'stair-climber': {
      feel: 'Glutes, front thighs, and calves working steadily alongside rising heart rate.',
      steps: ['Set a steady pace you can keep without hanging onto the console.', 'Place your full foot on each step and stand tall.', 'Use rails only lightly for balance if needed.'],
      mistakes: ['Leaning your bodyweight onto your elbows.', 'Taking tiny tiptoe steps.', 'Starting way too fast and burning out early.'],
    },
    'air-bike': {
      feel: 'Strong burn in your thighs and lungs during intervals, with upper-body help on push/pull handles.',
      steps: ['Adjust seat height so your leg has a slight bend at the bottom of the pedal stroke.', 'Push hard for 30s intervals using both legs and arms smoothly.', 'Spin easily during recovery between intervals.'],
      mistakes: ['Seat way too low (causes knee discomfort).', 'Going all-out in round one and crashing.', 'Rounding your upper back heavily.'],
    },
    'row-erg': {
      feel: 'Legs pushing first, followed by back and arms finishing the pull, plus cardio effort.',
      steps: ['Strap feet securely and sit tall with arms extended forward.', 'Drive through your legs first, then lean back slightly and pull handle to lower ribs.', 'Return arms, hinge forward, then bend knees smoothly for the next stroke.'],
      mistakes: ['Pulling early with your arms before legs finish driving.', 'Rounding the lower back at the catch.', 'Yanking the chain up toward your neck.'],
    },
  };

  function get(exId) {
    return GUIDES[exId] || null;
  }

  function renderGuide(ex) {
    if (!ex || !ex.id) return '';
    const g = GUIDES[ex.id];
    if (!g) return '';
    return `
      <div class="lo-guide-panel">
        <div class="lo-guide-feel">
          <div class="lo-guide-kicker">Where You Should Feel It</div>
          <p class="lo-guide-text">${g.feel}</p>
          <div class="lo-guide-note">Normal muscle effort or burn is expected. Stop if you feel sharp pain or joint discomfort.</div>
        </div>
        <div class="lo-guide-grid">
          <div>
            <div class="lo-guide-kicker">Technique</div>
            <ol class="lo-guide-list">
              ${g.steps.map((s) => `<li>${s}</li>`).join('')}
            </ol>
          </div>
          <div>
            <div class="lo-guide-kicker warn">Common Mistakes</div>
            <ul class="lo-guide-list bullets">
              ${g.mistakes.map((m) => `<li>${m}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  window.RevoGuides = { GUIDES, get, renderGuide };
})();
