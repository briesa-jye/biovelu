import { pose, bakeHips, type Motion, type Pose, type Pt, type Seg } from "./engine";

export type Item =
  | { k: "bench"; x1: number; x2: number; top: number }
  | { k: "pad"; p1: Pt; p2: Pt; w?: number; legs?: number[] }
  | { k: "backrest"; x: number; y1: number; y2: number }
  | { k: "box"; x1: number; x2: number; top: number }
  | { k: "plate"; at: "wrist" | "shoulder" | "hip"; r: number; dx?: number; dy?: number }
  | { k: "db"; r: number }
  | { k: "pbar"; x: number; y: number }
  | { k: "cable"; from: Pt }
  | { k: "bike" }
  | { k: "stripes" };

export type Hl = "torso" | Seg;
export type Cues = { setup: string[]; do: string[]; avoid: string[] };

export type Exercise = {
  id: string;
  name: string;
  kit: string;
  muscles: string[];
  level: "Beginner friendly" | "Intermediate" | "Advanced";
  tempo?: string;
  breathing: string;
  secs: number;
  view?: [number, number, number, number];
  hl: Hl[];
  scene: Item[];
  motion?: Motion;
  /** loop position that shows the exercise's most recognisable position (used for still thumbnails) */
  rest: number;
  cues: Cues;
  easier: string;
  harder: string;
};

const P = pose;

/* ---------- gym lifts ---------- */
const bench: Exercise = {
  id: "bench", name: "Barbell bench press", kit: "Barbell, bench", muscles: ["Chest", "Front of shoulders", "Triceps"], level: "Intermediate",
  tempo: "2 down, 1 pause, press up", breathing: "Breathe in on the way down, out as you press.", secs: 3.4, hl: ["uArm", "torso"], rest: 0.5,
  scene: [{ k: "bench", x1: -64, x2: 10, top: -20 }, { k: "plate", at: "wrist", r: 9 }],
  motion: { mode: "pingpong", ease: "smooth", anchor: { joint: "hip", x: 0, y: -26 },
    poses: [P({ torso: -90, head: -90, thigh: 95, shin: 0, foot: 90, uArm: 182, fArm: 180 }), P({ torso: -90, head: -90, thigh: 95, shin: 0, foot: 90, uArm: 58, fArm: 188 })] },
  cues: {
    setup: ["Lie so your eyes sit under the bar, feet flat on the floor.", "Squeeze your shoulder blades together and keep them there."],
    do: ["Lower the bar to your mid-chest with control.", "Keep your forearms upright under the bar.", "Press back up in a slight arc over your shoulders."],
    avoid: ["Bouncing the bar off your chest.", "Letting your hips lift off the bench."],
  },
  easier: "Dumbbell floor press", harder: "Pause at the chest for 2 seconds",
};

const pullup: Exercise = {
  id: "pullup", name: "Weighted pull-up", kit: "Pull-up bar, belt or vest", muscles: ["Back", "Biceps", "Rear shoulders"], level: "Advanced",
  tempo: "Pull up in 1, lower in 3", breathing: "Breathe out as you pull, in as you lower.", secs: 3.8, view: [-75, -162, 150, 172], hl: ["uArm", "torso"], rest: 0.5,
  scene: [{ k: "pbar", x: 0, y: -132 }, { k: "plate", at: "hip", r: 6, dy: 15 }],
  motion: { mode: "pingpong", ease: "smooth", anchor: { joint: "wrist", x: 0, y: -132 },
    poses: [P({ torso: 166, head: 168, uArm: 196, fArm: 192, thigh: -6, shin: -18, foot: 70 }), P({ torso: 168, head: 168, uArm: 372, fArm: 176, thigh: -24, shin: -62, foot: 55 })] },
  cues: {
    setup: ["Hang from the bar with a grip just wider than your shoulders.", "Start each rep from a full hang with your shoulders pulled down."],
    do: ["Drive your elbows down and back towards your hips.", "Get your chin over the bar.", "Lower all the way down under control."],
    avoid: ["Swinging or kicking to get up.", "Cutting the bottom of the rep short."],
  },
  easier: "Band-assisted pull-up", harder: "Add more weight or slow the lowering to 5 seconds",
};

const seatedpress: Exercise = {
  id: "seatedpress", name: "Seated dumbbell press", kit: "Dumbbells, upright bench", muscles: ["Shoulders", "Triceps", "Upper chest"], level: "Beginner friendly",
  tempo: "1 up, 2 down", breathing: "Breathe out as you press up.", secs: 3.2, view: [-75, -128, 150, 136], hl: ["uArm", "torso"], rest: 0.5,
  scene: [{ k: "bench", x1: -12, x2: 22, top: -22 }, { k: "backrest", x: -11, y1: -22, y2: -84 }, { k: "db", r: 6 }],
  motion: { mode: "pingpong", ease: "smooth", anchor: { joint: "hip", x: 0, y: -28 },
    poses: [P({ torso: -174, head: -176, thigh: 88, shin: 2, uArm: 12, fArm: 182 }), P({ torso: -174, head: -176, thigh: 88, shin: 2, uArm: 178, fArm: 180 })] },
  cues: {
    setup: ["Sit tall with your back against the pad and feet flat.", "Start with the dumbbells level with your shoulders."],
    do: ["Press straight up until your arms are almost straight.", "Keep your ribs down and your core braced.", "Lower back to shoulder height with control."],
    avoid: ["Arching your lower back off the pad.", "Letting the weights drift out in front of you."],
  },
  easier: "Lighter weights, one arm at a time", harder: "Standing press",
};

const inclinepress: Exercise = {
  id: "inclinepress", name: "Incline dumbbell press", kit: "Dumbbells, incline bench", muscles: ["Upper chest", "Shoulders", "Triceps"], level: "Intermediate",
  tempo: "2 down, 1 up", breathing: "Breathe in lowering, out pressing.", secs: 3.4, view: [-75, -128, 150, 136], hl: ["uArm", "torso"], rest: 0.5,
  scene: [{ k: "pad", p1: [-5, -22], p2: [-50, -58], w: 11, legs: [-34, -6] }, { k: "bench", x1: -8, x2: 22, top: -22 }, { k: "db", r: 6 }],
  motion: { mode: "pingpong", ease: "smooth", anchor: { joint: "hip", x: 0, y: -28 },
    poses: [P({ torso: -128, head: -132, thigh: 82, shin: 4, uArm: 182, fArm: 180 }), P({ torso: -128, head: -132, thigh: 82, shin: 4, uArm: 28, fArm: 188 })] },
  cues: {
    setup: ["Set the bench to a low incline, about 30 degrees.", "Plant your feet and keep your shoulder blades pinched back."],
    do: ["Lower the dumbbells to the sides of your upper chest.", "Press up and slightly in until your arms are straight."],
    avoid: ["Setting the bench too steep.", "Flaring your elbows straight out to the sides."],
  },
  easier: "Flat dumbbell press", harder: "Slow 4-second lowering",
};

const csrow: Exercise = {
  id: "csrow", name: "Chest-supported row", kit: "Dumbbells, incline bench", muscles: ["Mid back", "Lats", "Rear shoulders"], level: "Beginner friendly",
  tempo: "1 pull, 2 lower", breathing: "Breathe out as you pull.", secs: 3.0, hl: ["uArm", "torso"], rest: 0.5,
  scene: [{ k: "pad", p1: [-14, -27], p2: [17, -60], w: 11, legs: [-8, 12] }, { k: "db", r: 5.5 }],
  motion: { mode: "pingpong", ease: "smooth", anchor: { joint: "hip", x: -20, y: -32 },
    poses: [P({ torso: 135, head: 128, thigh: -70, shin: -20, foot: 90, uArm: 0, fArm: 0 }), P({ torso: 135, head: 128, thigh: -70, shin: -20, foot: 90, uArm: -80, fArm: 20 })] },
  cues: {
    setup: ["Lie chest-down on the bench with your head just above the top.", "Let your arms hang straight down."],
    do: ["Drive your elbows back and squeeze your shoulder blades.", "Pause for a beat at the top.", "Lower until your arms are straight again."],
    avoid: ["Shrugging your shoulders up to your ears.", "Lifting your chest off the pad."],
  },
  easier: "Lighter weights", harder: "Hold the top position for 3 seconds",
};

const sarow: Exercise = {
  id: "sarow", name: "Single-arm row", kit: "Dumbbell, bench", muscles: ["Lats", "Mid back", "Biceps"], level: "Beginner friendly",
  tempo: "1 up, 2 down", breathing: "Breathe out as you row.", secs: 3.0, hl: ["uArm", "torso"], rest: 0.5,
  scene: [{ k: "bench", x1: -22, x2: 36, top: -22 }, { k: "db", r: 5.5 }],
  motion: { mode: "pingpong", ease: "smooth", anchor: { joint: "hip", x: -8, y: -46 },
    poses: [P({ torso: 105, head: 100, thigh: -30, shin: -30, foot: 80, uArm: 0, fArm: 0, far: { uArm: 0, fArm: 0, thigh: 0, shin: -92, foot: -90 } }), P({ torso: 105, head: 100, thigh: -30, shin: -30, foot: 80, uArm: -72, fArm: 14, far: { uArm: 0, fArm: 0, thigh: 0, shin: -92, foot: -90 } })] },
  cues: {
    setup: ["Place one hand and the same-side knee on the bench.", "Keep your back flat and parallel to the floor."],
    do: ["Pull the dumbbell towards your hip, not your shoulder.", "Keep your elbow close to your body.", "Lower slowly until your arm is straight."],
    avoid: ["Twisting your torso to lift the weight.", "Rounding your lower back."],
  },
  easier: "Lighter weight", harder: "Add a 2-second pause at the top",
};

const facepull: Exercise = {
  id: "facepull", name: "Face pulls", kit: "Cable and rope", muscles: ["Rear shoulders", "Upper back", "Rotator cuff"], level: "Beginner friendly",
  tempo: "1 pull, 2 return", breathing: "Breathe out as you pull the rope back.", secs: 3.0, view: [-75, -128, 150, 136], hl: ["uArm", "torso"], rest: 0.5,
  scene: [{ k: "cable", from: [52, -88] }],
  motion: { mode: "pingpong", ease: "smooth", anchor: { joint: "ankle", x: 0, y: -5 },
    poses: [P({ torso: 183, head: 180, uArm: 88, fArm: 92 }), P({ torso: 178, head: 176, uArm: -82, fArm: 78 })] },
  cues: {
    setup: ["Set the cable at about head height with a rope attachment.", "Step back so the weight is lifted and your arms are straight."],
    do: ["Pull the rope towards your face, hands ending beside your ears.", "Keep your elbows high and let your hands split apart.", "Squeeze your upper back, then return slowly."],
    avoid: ["Leaning back to heave the weight.", "Using a weight so heavy your elbows drop."],
  },
  easier: "Lighter weight", harder: "Hold for 2 seconds at the end of each pull",
};

/* ---------- lower body ---------- */
const squat: Exercise = {
  id: "squat", name: "Back squat", kit: "Barbell, rack", muscles: ["Quads", "Glutes", "Core"], level: "Intermediate",
  tempo: "3 down, 1 up", breathing: "Breathe in and brace at the top, out as you drive up.", secs: 3.8, hl: ["thigh", "shin"], rest: 0.5,
  scene: [{ k: "plate", at: "shoulder", r: 9, dx: -3, dy: -3 }],
  motion: { mode: "pingpong", ease: "smooth", anchor: { joint: "ankle", x: 0, y: -5 },
    poses: [P({ torso: 180, head: 180, uArm: -50, fArm: 170 }), P({ torso: 146, head: 152, thigh: 88, shin: -22, uArm: -50, fArm: 170 })] },
  cues: {
    setup: ["Stand with feet just wider than your hips, toes slightly out.", "Set the bar across your upper back and brace your core."],
    do: ["Sit your hips back and down, knees tracking over your toes.", "Go down until your thighs are about parallel.", "Drive through the whole foot to stand."],
    avoid: ["Letting your knees cave inwards.", "Rounding your lower back at the bottom."],
  },
  easier: "Goblet squat", harder: "Pause for 2 seconds at the bottom",
};

const rdl: Exercise = {
  id: "rdl", name: "Romanian deadlift", kit: "Barbell or dumbbells", muscles: ["Hamstrings", "Glutes", "Lower back"], level: "Intermediate",
  tempo: "3 down, 1 up", breathing: "Breathe in on the way down, out as you stand.", secs: 3.6, hl: ["thigh", "torso"], rest: 0.5,
  scene: [{ k: "plate", at: "wrist", r: 8 }],
  motion: { mode: "pingpong", ease: "smooth", anchor: { joint: "ankle", x: 0, y: -5 },
    poses: [P({ torso: 180, head: 180, thigh: 8, shin: -6, uArm: 0, fArm: 0 }), P({ torso: 98, head: 112, thigh: 12, shin: -8, uArm: 0, fArm: 0 })] },
  cues: {
    setup: ["Stand tall holding the weight in front of your thighs.", "Soften your knees and keep them that way."],
    do: ["Push your hips straight back, sliding the weight down your legs.", "Keep your back flat and the weight close to you.", "Stop when you feel a stretch in the back of your legs, then drive your hips forward."],
    avoid: ["Rounding your back to reach lower.", "Letting the weight swing away from your legs."],
  },
  easier: "Dumbbell RDL, lighter weight", harder: "Single-leg RDL",
};

const trapbar: Exercise = {
  id: "trapbar", name: "Trap-bar deadlift", kit: "Trap bar", muscles: ["Glutes", "Quads", "Back"], level: "Intermediate",
  tempo: "Lift in 1, lower in 2", breathing: "Brace before you lift, breathe out at the top.", secs: 3.4, hl: ["thigh", "torso"], rest: 0.5,
  scene: [{ k: "plate", at: "wrist", r: 10 }],
  motion: { mode: "pingpong", ease: "smooth", anchor: { joint: "ankle", x: 0, y: -5 },
    poses: [P({ torso: 180, head: 180, thigh: 0, shin: 0, uArm: 0, fArm: 0 }), P({ torso: 125, head: 136, thigh: 62, shin: -22, uArm: 0, fArm: 0 })] },
  cues: {
    setup: ["Stand in the middle of the bar, feet about hip width.", "Hinge down and grip the handles with a flat back."],
    do: ["Push the floor away and stand tall, keeping the bar close.", "Squeeze your glutes at the top.", "Lower by sending your hips back first."],
    avoid: ["Yanking the bar off the floor.", "Leaning back at the top."],
  },
  easier: "Kettlebell deadlift", harder: "Deficit or paused first inch",
};

const lunge: Exercise = {
  id: "lunge", name: "Walking lunge", kit: "Bodyweight or dumbbells", muscles: ["Quads", "Glutes", "Balance"], level: "Beginner friendly",
  tempo: "2 down, 1 up", breathing: "Breathe in lowering, out stepping up.", secs: 3.4, hl: ["thigh", "shin"], rest: 0.5,
  scene: [],
  motion: { mode: "pingpong", ease: "smooth", anchor: { joint: "ankle", x: 6, y: -5 },
    poses: [P({ torso: 180, head: 180, thigh: 0, shin: 0, far: { thigh: -10, shin: -12, foot: 60 } }), P({ torso: 180, head: 180, thigh: 88, shin: -2, far: { thigh: -22, shin: -102, foot: 20 } })] },
  cues: {
    setup: ["Stand tall with your core braced and chest up.", "Take a long step forward."],
    do: ["Lower until both knees are bent about 90 degrees.", "Keep your front knee over your ankle.", "Push through your front foot to step into the next stride."],
    avoid: ["Letting your front knee collapse inwards.", "Taking steps so short your knee goes far past your toes."],
  },
  easier: "Reverse lunge", harder: "Hold dumbbells at your sides",
};

const calf: Exercise = {
  id: "calf", name: "Calf raise", kit: "Bodyweight, step optional", muscles: ["Calves", "Ankles"], level: "Beginner friendly",
  tempo: "1 up, 1 pause, 3 down", breathing: "Breathe out as you rise.", secs: 2.6, hl: ["shin"], rest: 0.5,
  scene: [],
  motion: { mode: "pingpong", ease: "smooth", anchor: { joint: "toe", x: 4, y: -3 },
    poses: [P({ foot: 75 }), P({ foot: 8 })] },
  cues: {
    setup: ["Stand tall with your feet hip width apart.", "Rest a hand on a wall or rack for balance if you need to."],
    do: ["Rise as high as you can onto the balls of your feet.", "Pause at the top for a second.", "Lower slowly until your heels are level or just below."],
    avoid: ["Bouncing at the bottom.", "Rolling your ankles out to the sides."],
  },
  easier: "Seated calf raise", harder: "Single-leg calf raise",
};

const box: Exercise = {
  id: "boxjump", name: "Box jump", kit: "Plyo box", muscles: ["Glutes", "Quads", "Calves"], level: "Intermediate",
  tempo: "Explosive up, step down", breathing: "Breathe out as you jump.", secs: 4.6, view: [-80, -142, 160, 150], hl: ["thigh", "shin"], rest: 0.0,
  scene: [{ k: "box", x1: 34, x2: 72, top: -26 }],
  motion: { mode: "cycle", ease: "smooth", poses: [
    P({ torso: 180, head: 180, anchor: { joint: "ankle", x: -30, y: -5 } }),
    P({ torso: 140, head: 150, thigh: 76, shin: -26, uArm: -55, fArm: -35, anchor: { joint: "ankle", x: -30, y: -5 } }),
    P({ torso: 176, head: 176, thigh: 2, shin: 4, foot: 40, uArm: 150, fArm: 165, anchor: { joint: "toe", x: -26, y: -3 } }),
    P({ torso: 160, head: 165, thigh: 82, shin: -12, foot: 70, uArm: 100, fArm: 110, hip: [8, -84] }),
    P({ torso: 150, head: 156, thigh: 78, shin: -22, uArm: 70, fArm: 100, anchor: { joint: "ankle", x: 52, y: -31 } }),
    P({ torso: 180, head: 180, anchor: { joint: "ankle", x: 52, y: -31 } }),
  ] },
  cues: {
    setup: ["Stand about a foot from a stable box, feet hip width.", "Start with a box height you can land on with a soft knee bend."],
    do: ["Swing your arms back, load your hips, then swing up as you jump.", "Land softly on the whole foot with your knees bent.", "Stand tall, then step down one foot at a time."],
    avoid: ["Jumping down from the box. Step down instead.", "Landing with locked, straight knees."],
  },
  easier: "Lower box or step-ups", harder: "Higher box, slower reset between reps",
};

/* ---------- core and mobility ---------- */
const plank: Exercise = {
  id: "plank", name: "Plank", kit: "Mat", muscles: ["Core", "Shoulders", "Glutes"], level: "Beginner friendly",
  breathing: "Breathe slowly and steadily. Don't hold your breath.", secs: 4.0, view: [-80, -100, 160, 108], hl: ["torso"], rest: 0.5,
  scene: [{ k: "stripes" }],
  motion: { mode: "pingpong", ease: "smooth", anchor: { joint: "toe", x: -62, y: -3 },
    poses: [P({ torso: 99, head: 96, thigh: -82, shin: -82, foot: 30, uArm: 0, fArm: 90 }), P({ torso: 97, head: 94, thigh: -80, shin: -80, foot: 30, uArm: 0, fArm: 90 })] },
  cues: {
    setup: ["Place your forearms on the floor with elbows under your shoulders.", "Walk your feet back until your body is in a straight line."],
    do: ["Squeeze your glutes and brace your abs.", "Push the floor away through your forearms.", "Hold the position and keep breathing."],
    avoid: ["Letting your hips sag or pike up.", "Dropping your head or looking forward."],
  },
  easier: "Plank on your knees or hands on a bench", harder: "Lift one foot off the floor",
};

const mobility: Exercise = {
  id: "mobility", name: "Hip and thoracic mobility flow", kit: "Mat", muscles: ["Upper back", "Hips", "Shoulders"], level: "Beginner friendly",
  breathing: "Breathe in to prepare, out as you rotate.", secs: 4.6, view: [-80, -100, 160, 108], hl: ["torso"], rest: 0.9,
  scene: [{ k: "stripes" }],
  motion: { mode: "pingpong", ease: "smooth", anchor: { joint: "hip", x: -6, y: -27 },
    poses: [
      P({ torso: 100, head: 104, thigh: 0, shin: -90, foot: -90, uArm: 0, fArm: 0, far: { uArm: 0, fArm: 0 } }),
      P({ torso: 98, head: 118, thigh: 0, shin: -90, foot: -90, uArm: 72, fArm: 150, far: { uArm: 0, fArm: 0 } }),
      P({ torso: 94, head: 160, thigh: 0, shin: -90, foot: -90, uArm: 178, fArm: 180, far: { uArm: 0, fArm: 0 } }),
    ] },
  cues: {
    setup: ["Start on your hands and knees, hands under shoulders, knees under hips.", "Place one hand lightly behind your head."],
    do: ["Rotate your chest and bring your elbow towards the ceiling.", "Follow your elbow with your eyes.", "Return slowly, then repeat on the other side."],
    avoid: ["Forcing the stretch or bouncing.", "Letting your hips swing sideways."],
  },
  easier: "Smaller range of motion", harder: "Add a slow breath in each position",
};

/* ---------- cardio ---------- */
const runPoses = (lean: number, drive: number): Pose[] => {
  const f = (v: number) => v * drive;
  return [
    P({ torso: lean, head: lean + 4, thigh: f(38), shin: f(12), foot: 85, uArm: -35, fArm: 55 }),
    P({ torso: lean, head: lean + 4, thigh: 5, shin: -3, foot: 88, uArm: 0, fArm: 90 }),
    P({ torso: lean, head: lean + 4, thigh: -f(28), shin: -f(40), foot: 50, uArm: 40, fArm: 130 }),
    P({ torso: lean, head: lean + 4, thigh: -8, shin: -105, foot: 15, uArm: 30, fArm: 120 }),
    P({ torso: lean, head: lean + 4, thigh: f(62), shin: -f(35), foot: 60, uArm: 10, fArm: 100 }),
    P({ torso: lean, head: lean + 4, thigh: f(48), shin: f(22), foot: 80, uArm: -15, fArm: 75 }),
  ];
};
const runMotion = (lean: number, drive: number, amp: number): Motion => ({
  mode: "cycle", ease: "linear", farPhase: 0.5, hipX: 0, poses: runPoses(lean, drive),
  bob: (t) => 3 + amp * Math.cos(4 * Math.PI * (t - 1 / 6)),
});
const run: Exercise = {
  id: "run", name: "Easy run", kit: "Running shoes", muscles: ["Legs", "Heart and lungs"], level: "Beginner friendly",
  breathing: "Aim for a pace where you can hold a conversation.", secs: 1.5, hl: ["thigh", "shin"], rest: 0.1,
  scene: [{ k: "stripes" }], motion: runMotion(170, 1, 2.4),
  cues: {
    setup: ["Run tall with a slight lean from your ankles, not your waist.", "Keep your shoulders relaxed and elbows bent about 90 degrees."],
    do: ["Land softly with your foot under your body.", "Keep a quick, light stride.", "Keep the effort easy enough to talk."],
    avoid: ["Overstriding with your foot far in front.", "Starting too fast."],
  },
  easier: "Run-walk intervals", harder: "Extend your time at the same easy effort",
};
const runfast: Exercise = {
  ...run, id: "runfast", name: "Fast intervals", kit: "Running shoes", secs: 0.9, motion: runMotion(160, 1.22, 3.4),
  breathing: "Breathing will be hard. Recover fully between efforts.",
  cues: {
    setup: ["Warm up with 10 minutes of easy running first.", "Pick a route or track where you can run hard safely."],
    do: ["Run hard but controlled for the work interval.", "Drive your arms and keep your stride quick.", "Walk or jog easy between intervals to recover."],
    avoid: ["Sprinting all-out in the first interval.", "Skipping the warm-up."],
  },
  easier: "Shorter work intervals with longer rests", harder: "Add one more interval",
};

const walk: Exercise = {
  id: "walk", name: "Easy walk", kit: "Comfortable shoes", muscles: ["Legs", "Heart"], level: "Beginner friendly",
  breathing: "Nice and relaxed, breathing through your nose if you can.", secs: 1.5, hl: ["thigh", "shin"], rest: 0.1,
  scene: [{ k: "stripes" }],
  motion: { mode: "cycle", ease: "linear", farPhase: 0.5, hipX: 0, bob: (t) => 1.4 * Math.cos(4 * Math.PI * t),
    poses: [
      P({ torso: 178, head: 178, thigh: 22, shin: 5, foot: 108, uArm: -22, fArm: -8 }),
      P({ torso: 178, head: 178, thigh: 0, shin: 0, foot: 90, uArm: 0, fArm: 8 }),
      P({ torso: 178, head: 178, thigh: -18, shin: -28, foot: 48, uArm: 24, fArm: 38 }),
      P({ torso: 178, head: 178, thigh: 12, shin: -36, foot: 80, uArm: 8, fArm: 22 }),
    ] },
  cues: {
    setup: ["Stand tall, shoulders relaxed, eyes ahead.", "Let your arms swing naturally."],
    do: ["Take comfortable, even steps.", "Roll through each foot from heel to toe.", "Keep the pace easy and steady."],
    avoid: ["Hunching over a phone.", "Overstriding."],
  },
  easier: "Shorter walks more often", harder: "Walk faster or on hills",
};

const bike: Exercise = {
  id: "bike", name: "Easy bike", kit: "Bike or stationary bike", muscles: ["Legs", "Heart and lungs"], level: "Beginner friendly",
  breathing: "Keep the effort conversational.", secs: 1.6, view: [-75, -112, 150, 122], hl: ["thigh", "shin"], rest: 0.1,
  scene: [{ k: "bike" }],
  cues: {
    setup: ["Set your saddle so your knee is slightly bent at the bottom of the pedal stroke.", "Relax your shoulders and hands."],
    do: ["Pedal in smooth circles at a steady pace.", "Keep your effort easy and conversational."],
    avoid: ["Gripping the handlebars hard.", "Pushing a gear so heavy it strains your knees."],
  },
  easier: "Shorter ride", harder: "Extend your time at the same easy effort",
};

export const exercises: Exercise[] = [bench, pullup, seatedpress, inclinepress, csrow, sarow, facepull, squat, rdl, trapbar, lunge, calf, box, plank, mobility, run, runfast, walk, bike];

// Bake per-keyframe hips for motions that carry their own anchors.
for (const e of exercises) if (e.motion && !e.motion.anchor) e.motion = bakeHips(e.motion);

export const byId = (id: string) => exercises.find((e) => e.id === id);

/** Names used in the training plan, mapped to demonstrations. */
const map: Record<string, string[]> = {
  "barbell bench press": ["bench"], "weighted pull-up": ["pullup"], "seated dumbbell press": ["seatedpress"], "chest-supported row": ["csrow"], "face pulls": ["facepull"],
  "easy run or bike": ["run", "bike"], "cool-down mobility": ["mobility"], "back squat": ["squat"], "romanian deadlift": ["rdl"], "walking lunge": ["lunge"], "calf raise": ["calf"],
  plank: ["plank"], "easy walk": ["walk"], "hip and thoracic mobility flow": ["mobility"], "trap-bar deadlift": ["trapbar"], "box jump": ["boxjump"], "incline dumbbell press": ["inclinepress"],
  "single-arm row": ["sarow"], "steady aerobic": ["run"], "vo2 intervals": ["runfast"],
};
export const demosFor = (name: string): Exercise[] => (map[name.toLowerCase()] ?? []).map((id) => byId(id)).filter(Boolean) as Exercise[];
