// Illustrative demo data for the Biovelu platform. Not real medical results.

export type Marker = {
  id: string; name: string; cat: string; value: number; unit: string;
  lo: number; hi: number; prev: number; measures: string; factors: string;
};
export type Status = "within" | "low" | "high";

export const categories = ["All", "Lipids", "Metabolic", "Inflammation", "Iron & vitamins", "Hormones", "Amino acids"] as const;

export const markers: Marker[] = [
  { id: "apob", name: "Apolipoprotein B", cat: "Lipids", value: 62, unit: "mg/dL", lo: 40, hi: 130, prev: 74, measures: "The number of cholesterol-carrying particles in the blood.", factors: "Diet pattern, body weight, physical activity, genetics and some medicines." },
  { id: "ldl", name: "LDL cholesterol", cat: "Lipids", value: 98, unit: "mg/dL", lo: 0, hi: 130, prev: 112, measures: "The amount of cholesterol carried in low-density lipoproteins.", factors: "Dietary fat and fibre intake, body weight, activity level and genetics." },
  { id: "hdl", name: "HDL cholesterol", cat: "Lipids", value: 58, unit: "mg/dL", lo: 40, hi: 100, prev: 55, measures: "The amount of cholesterol carried in high-density lipoproteins.", factors: "Physical activity, smoking, body weight, alcohol intake and genetics." },
  { id: "tg", name: "Triglycerides", cat: "Lipids", value: 142, unit: "mg/dL", lo: 0, hi: 150, prev: 165, measures: "A type of fat in the blood that stores energy from food.", factors: "Recent meals, alcohol, refined carbohydrate intake, body weight and activity." },
  { id: "lpa", name: "Lipoprotein(a)", cat: "Lipids", value: 18, unit: "nmol/L", lo: 0, hi: 75, prev: 18, measures: "A cholesterol-carrying particle whose level is largely set by genetics.", factors: "Mostly inherited. Lifestyle has limited influence on this marker." },
  { id: "hba1c", name: "HbA1c", cat: "Metabolic", value: 5.1, unit: "%", lo: 4, hi: 5.6, prev: 5.3, measures: "Average blood glucose over roughly the last three months.", factors: "Diet, physical activity, body weight, sleep and some medical conditions." },
  { id: "glu", name: "Fasting glucose", cat: "Metabolic", value: 92, unit: "mg/dL", lo: 70, hi: 99, prev: 95, measures: "Blood sugar after an overnight fast.", factors: "The previous evening's meal, sleep, stress, activity and illness." },
  { id: "ins", name: "Fasting insulin", cat: "Metabolic", value: 9.4, unit: "µIU/mL", lo: 2, hi: 25, prev: 11.2, measures: "The hormone that helps move glucose from the blood into cells.", factors: "Body composition, physical activity, diet, sleep and stress." },
  { id: "homa", name: "HOMA-IR", cat: "Metabolic", value: 2.1, unit: "", lo: 0, hi: 2.5, prev: 2.6, measures: "A calculation from fasting glucose and insulin.", factors: "The same factors that influence glucose and insulin." },
  { id: "crp", name: "hs-CRP", cat: "Inflammation", value: 0.8, unit: "mg/L", lo: 0, hi: 3, prev: 1.4, measures: "A protein made by the liver that rises with inflammation.", factors: "Recent illness or injury, body weight, sleep, smoking and activity." },
  { id: "hcy", name: "Homocysteine", cat: "Inflammation", value: 11.8, unit: "µmol/L", lo: 5, hi: 15, prev: 12.6, measures: "An amino acid processed with the help of B vitamins.", factors: "B-vitamin intake, kidney function, age and genetics." },
  { id: "fer", name: "Ferritin", cat: "Iron & vitamins", value: 24, unit: "ng/mL", lo: 30, hi: 300, prev: 31, measures: "A protein that stores iron. It is often used as an indicator of iron stores.", factors: "Dietary iron, blood loss, absorption, inflammation and some medical conditions." },
  { id: "tsat", name: "Transferrin saturation", cat: "Iron & vitamins", value: 22, unit: "%", lo: 20, hi: 50, prev: 25, measures: "How much of the iron-carrying protein transferrin is occupied.", factors: "Iron intake, time of day, recent meals and iron supplements." },
  { id: "vitd", name: "Vitamin D (25-OH)", cat: "Iron & vitamins", value: 62, unit: "nmol/L", lo: 50, hi: 125, prev: 58, measures: "The main circulating form of vitamin D.", factors: "Sun exposure, season, skin type, diet and supplements." },
  { id: "b12", name: "Vitamin B12", cat: "Iron & vitamins", value: 480, unit: "pmol/L", lo: 150, hi: 700, prev: 455, measures: "A vitamin involved in nerve function and red blood cell formation.", factors: "Intake from animal foods, absorption, age and some medicines." },
  { id: "tsh", name: "TSH", cat: "Hormones", value: 2.1, unit: "mIU/L", lo: 0.4, hi: 4, prev: 2.3, measures: "A pituitary hormone that signals the thyroid gland.", factors: "Thyroid health, iodine intake, illness, pregnancy and some medicines." },
  { id: "test", name: "Total testosterone", cat: "Hormones", value: 17.5, unit: "nmol/L", lo: 8.6, hi: 29, prev: 16.2, measures: "The total amount of testosterone in the blood.", factors: "Age, time of day, sleep, body composition, illness and some medicines." },
  { id: "cort", name: "Cortisol (morning)", cat: "Hormones", value: 410, unit: "nmol/L", lo: 170, hi: 500, prev: 440, measures: "A hormone that follows a daily rhythm and is released in response to stress.", factors: "Time of sampling, sleep, stress, illness and some medicines." },
  { id: "leu", name: "Leucine", cat: "Amino acids", value: 118, unit: "µmol/L", lo: 75, hi: 200, prev: 112, measures: "An essential branched-chain amino acid obtained from protein foods.", factors: "Recent protein intake, fasting time and muscle activity." },
  { id: "ile", name: "Isoleucine", cat: "Amino acids", value: 62, unit: "µmol/L", lo: 40, hi: 120, prev: 60, measures: "An essential branched-chain amino acid obtained from protein foods.", factors: "Recent protein intake and fasting time." },
  { id: "val", name: "Valine", cat: "Amino acids", value: 210, unit: "µmol/L", lo: 150, hi: 310, prev: 205, measures: "An essential branched-chain amino acid obtained from protein foods.", factors: "Recent protein intake and fasting time." },
  { id: "lys", name: "Lysine", cat: "Amino acids", value: 165, unit: "µmol/L", lo: 110, hi: 230, prev: 160, measures: "An essential amino acid involved in tissue building.", factors: "Recent protein intake and fasting time." },
  { id: "trp", name: "Tryptophan", cat: "Amino acids", value: 48, unit: "µmol/L", lo: 35, hi: 80, prev: 50, measures: "An essential amino acid the body uses to make serotonin and melatonin.", factors: "Protein intake and time since your last meal." },
  { id: "tau", name: "Taurine", cat: "Amino acids", value: 38, unit: "µmol/L", lo: 30, hi: 100, prev: 42, measures: "A sulphur-containing amino acid found in many tissues.", factors: "Intake from fish and meat, and the body's own production." },
  { id: "gly", name: "Glycine", cat: "Amino acids", value: 240, unit: "µmol/L", lo: 180, hi: 400, prev: 232, measures: "The smallest amino acid, found in collagen and many proteins.", factors: "Protein intake and the body's own production." },
];

export const askByCat: Record<string, string> = {
  Lipids: "What do my cholesterol-related results mean for my overall heart health, given my age and history?",
  Metabolic: "How do my blood sugar results fit with my overall health and family history?",
  Inflammation: "Could anything recent (illness, injury, training) explain this result, and should I retest?",
  "Iron & vitamins": "Is it worth investigating this result further, and should I retest or change anything?",
  Hormones: "Do these results fit with how I feel, and is any follow-up worthwhile?",
  "Amino acids": "Is this test routinely useful for me, or is my general diet and health the better focus?",
};

export function status(m: Marker): Status {
  if (m.value < m.lo) return "low";
  if (m.value > m.hi) return "high";
  return "within";
}
function bounds(m: Marker) {
  const span = m.hi - m.lo || 1;
  return { min: m.lo - span * 0.6, max: m.hi + span * 0.6 };
}
export function position(m: Marker): number {
  const { min, max } = bounds(m);
  return Math.max(2, Math.min(98, ((m.value - min) / (max - min)) * 100));
}
export function band(m: Marker): { left: number; width: number } {
  const { min, max } = bounds(m);
  return { left: ((m.lo - min) / (max - min)) * 100, width: ((m.hi - m.lo) / (max - min)) * 100 };
}
export const statusLabel: Record<Status, string> = { within: "Within range", low: "Below range", high: "Above range" };

export const counts = () => {
  const c = { within: 0, outside: 0 };
  markers.forEach((m) => (status(m) === "within" ? c.within++ : c.outside++));
  return c;
};

export const wellnessFocus = [
  { id: "wake", title: "Keep a steady wake time", body: "Your wake time varied by 70 minutes this week. A consistent time anchors your body clock.", tag: "Sleep", href: "/dashboard/sleep" },
  { id: "z2", title: "Get three zone 2 sessions in", body: "You completed 2 of 3 planned easy aerobic sessions last week.", tag: "Training", href: "/dashboard/training" },
  { id: "prot", title: "Spread protein across the day", body: "Most of your protein lands at dinner. Your plan spreads it across four meals.", tag: "Nutrition", href: "/dashboard/nutrition" },
  { id: "steps", title: "Add a short walk after dinner", body: "Your step count dips in the evening. A 10-minute walk is an easy habit to add.", tag: "Activity", href: "/dashboard/velu" },
];

export const dataTypes = [
  { n: "Blood tests", have: true }, { n: "DEXA scan", have: true }, { n: "Wearable data", have: true },
  { n: "Body measurements", have: true }, { n: "Genetics", have: false }, { n: "Gut health test", have: false },
];

export const apobTrend = [
  { d: "Jan", v: 88 }, { d: "Mar", v: 81 }, { d: "May", v: 74 }, { d: "Jul", v: 70 }, { d: "Sep", v: 66 }, { d: "Now", v: 62 },
];

export const sources = [
  { id: "apple", name: "Apple Health", detail: "Steps, workouts, sleep, heart rate", connected: true },
  { id: "garmin", name: "Garmin", detail: "Training load, VO2 max, HRV", connected: true },
  { id: "oura", name: "Oura", detail: "Sleep stages, readiness, temperature", connected: false },
  { id: "whoop", name: "Whoop", detail: "Strain, recovery, sleep performance", connected: false },
  { id: "strava", name: "Strava", detail: "Runs, rides and swims", connected: false },
  { id: "cgm", name: "Continuous glucose", detail: "Libre and Dexcom exports", connected: false },
];

export const startingUploads = [
  { id: "u1", name: "Blood panel · Full lipid + metabolic.pdf", type: "Blood test", date: "12 Nov 2026", size: "412 KB", status: "done", found: "128 markers" },
  { id: "u2", name: "DEXA scan · Body composition.pdf", type: "DEXA", date: "28 Oct 2026", size: "1.2 MB", status: "done", found: "42 measures" },
  { id: "u3", name: "Garmin export · Sep to Nov.zip", type: "Garmin", date: "2 Nov 2026", size: "8.4 MB", status: "done", found: "74 sessions" },
];

export const bodyComp = [
  { k: "Body fat", v: "21.4%", d: "−1.8% since Oct", good: true },
  { k: "Lean mass", v: "58.2 kg", d: "+1.4 kg since Oct", good: true },
  { k: "Visceral fat", v: "0.42 kg", d: "Healthy", good: true },
  { k: "Bone density", v: "T-score 0.8", d: "Above average", good: true },
];

export const macroTargets = { kcal: 2640, protein: 168, carbs: 285, fat: 78, fibre: 38 };

export const aminoTargets = [
  { n: "Leucine", have: 2.1, target: 3.0, unit: "g / meal" },
  { n: "Lysine", have: 2.6, target: 2.6, unit: "g / meal" },
  { n: "Methionine + cysteine", have: 1.1, target: 1.2, unit: "g / meal" },
  { n: "Tryptophan", have: 0.9, target: 0.9, unit: "g / day" },
  { n: "Glycine", have: 2.0, target: 3.0, unit: "g / day" },
  { n: "Taurine", have: 0.3, target: 1.0, unit: "g / day" },
];

export const microTargets = [
  { n: "Iron", have: 11, target: 18, unit: "mg" },
  { n: "Vitamin D", have: 8, target: 25, unit: "µg" },
  { n: "Magnesium", have: 320, target: 420, unit: "mg" },
  { n: "Zinc", have: 11, target: 11, unit: "mg" },
  { n: "Omega-3 (EPA+DHA)", have: 0.8, target: 2, unit: "g" },
  { n: "Vitamin B12", have: 4.2, target: 2.4, unit: "µg" },
];

type Meal = { slot: string; name: string; kcal: number; p: number; note: string };
const mealsByDay: Meal[][] = [
  [
    { slot: "Breakfast", name: "Greek yoghurt bowl, berries, oats, pumpkin seeds", kcal: 520, p: 42, note: "High-protein start to the day." },
    { slot: "Lunch", name: "Chicken, quinoa and spinach bowl with lemon and olive oil", kcal: 680, p: 52, note: "Balanced plate: protein, fibre and slow carbs." },
    { slot: "Snack", name: "Apple and whey shake", kcal: 290, p: 30, note: "Easy protein between meals." },
    { slot: "Dinner", name: "Baked salmon, sweet potato, broccoli", kcal: 760, p: 46, note: "Plenty of vegetables with a lean protein." },
  ],
  [
    { slot: "Breakfast", name: "Three-egg omelette, spinach, sourdough", kcal: 560, p: 38, note: "Protein and fibre to keep you full." },
    { slot: "Lunch", name: "Lean beef, lentil and roasted veg salad", kcal: 700, p: 50, note: "Easy to batch-cook for the week." },
    { slot: "Snack", name: "Cottage cheese, walnuts, kiwi", kcal: 300, p: 28, note: "A simple snack you can prep ahead." },
    { slot: "Dinner", name: "Prawn and brown rice stir-fry with greens", kcal: 700, p: 44, note: "Comforting, and easy to scale for the family." },
  ],
  [
    { slot: "Breakfast", name: "Overnight oats with whey, chia and banana", kcal: 540, p: 40, note: "Easy to prepare ahead of time." },
    { slot: "Lunch", name: "Turkey, avocado and hummus wrap with salad", kcal: 650, p: 48, note: "Plenty of colour and vegetables." },
    { slot: "Snack", name: "Edamame and dark chocolate", kcal: 280, p: 22, note: "Pairs well after training." },
    { slot: "Dinner", name: "Slow-cooked chicken and bone broth stew with root veg", kcal: 780, p: 52, note: "Lighter dinner to finish the day." },
  ],
  [
    { slot: "Breakfast", name: "Smoked salmon, avocado and eggs on rye", kcal: 600, p: 40, note: "Good before a morning session." },
    { slot: "Lunch", name: "Tuna, white bean and tomato salad", kcal: 620, p: 50, note: "Portable for a busy day." },
    { slot: "Snack", name: "Greek yoghurt and almonds", kcal: 260, p: 24, note: "Light and quick." },
    { slot: "Dinner", name: "Beef and vegetable chilli with brown rice", kcal: 800, p: 54, note: "Batch-cook and keep leftovers for lunch." },
  ],
  [
    { slot: "Breakfast", name: "Protein pancakes, blueberries, yoghurt", kcal: 560, p: 42, note: "High-protein start to the day." },
    { slot: "Lunch", name: "Grilled chicken, farro and roasted pepper plate", kcal: 680, p: 52, note: "Balanced plate: protein, fibre and slow carbs." },
    { slot: "Snack", name: "Whey shake and a banana", kcal: 280, p: 28, note: "Easy protein between meals." },
    { slot: "Dinner", name: "Miso cod, soba and bok choy", kcal: 720, p: 46, note: "Plenty of vegetables with a lean protein." },
  ],
  [
    { slot: "Breakfast", name: "Shakshuka with feta and sourdough", kcal: 560, p: 34, note: "Protein and fibre to keep you full." },
    { slot: "Lunch", name: "Lamb, chickpea and herb bowl", kcal: 740, p: 48, note: "Easy to batch-cook for the week." },
    { slot: "Snack", name: "Cottage cheese and pineapple", kcal: 240, p: 26, note: "A simple snack you can prep ahead." },
    { slot: "Dinner", name: "Sea bass, new potatoes and green beans", kcal: 720, p: 46, note: "Comforting, and easy to scale for the family." },
  ],
  [
    { slot: "Breakfast", name: "Veggie scramble, avocado and toast", kcal: 540, p: 34, note: "Easy to prepare ahead of time." },
    { slot: "Lunch", name: "Chicken soup with barley and greens", kcal: 600, p: 46, note: "Plenty of colour and vegetables." },
    { slot: "Snack", name: "Skyr, honey and walnuts", kcal: 280, p: 26, note: "Pairs well after training." },
    { slot: "Dinner", name: "Roast chicken, roasted veg and lentils", kcal: 780, p: 54, note: "Lighter dinner to finish the day." },
  ],
];
export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const mealPlan = days.map((d, i) => ({ day: d, meals: mealsByDay[i] }));

export type Exercise = { name: string; sets: string; load: string; note?: string };
export type Session = { day: string; title: string; focus: string; mins: number; type: "strength" | "cardio" | "recovery" | "rest"; exercises: Exercise[] };
export const sessions: Session[] = [
  { day: "Mon", title: "Upper strength", focus: "Push and pull", mins: 55, type: "strength", exercises: [
    { name: "Barbell bench press", sets: "4 × 6", load: "RPE 8", note: "2 min rest" }, { name: "Weighted pull-up", sets: "4 × 6", load: "RPE 8" },
    { name: "Seated dumbbell press", sets: "3 × 10", load: "RPE 7" }, { name: "Chest-supported row", sets: "3 × 10", load: "RPE 7" }, { name: "Face pulls", sets: "3 × 15", load: "Light" } ] },
  { day: "Tue", title: "Zone 2 base", focus: "Aerobic engine", mins: 50, type: "cardio", exercises: [
    { name: "Easy run or bike", sets: "45 min", load: "HR 125 to 138", note: "Nose-breathing pace" }, { name: "Cool-down mobility", sets: "5 min", load: "Easy" } ] },
  { day: "Wed", title: "Lower strength", focus: "Squat and hinge", mins: 60, type: "strength", exercises: [
    { name: "Back squat", sets: "4 × 5", load: "RPE 8", note: "3 min rest" }, { name: "Romanian deadlift", sets: "3 × 8", load: "RPE 7" },
    { name: "Walking lunge", sets: "3 × 12 / leg", load: "RPE 7" }, { name: "Calf raise", sets: "3 × 15", load: "RPE 8" }, { name: "Plank", sets: "3 × 45 s", load: "Bodyweight" } ] },
  { day: "Thu", title: "Recovery", focus: "Mobility and walk", mins: 30, type: "recovery", exercises: [
    { name: "Easy walk", sets: "20 min", load: "Outdoors" }, { name: "Hip and thoracic mobility flow", sets: "10 min", load: "Easy" } ] },
  { day: "Fri", title: "Full-body power", focus: "Speed and strength", mins: 50, type: "strength", exercises: [
    { name: "Trap-bar deadlift", sets: "4 × 4", load: "RPE 8" }, { name: "Box jump", sets: "4 × 5", load: "Bodyweight" },
    { name: "Incline dumbbell press", sets: "3 × 8", load: "RPE 8" }, { name: "Single-arm row", sets: "3 × 10", load: "RPE 7" } ] },
  { day: "Sat", title: "Long zone 2 + VO2 finisher", focus: "Aerobic capacity", mins: 75, type: "cardio", exercises: [
    { name: "Steady aerobic", sets: "60 min", load: "HR 125 to 138" }, { name: "VO2 intervals", sets: "4 × 4 min", load: "HR 90%+", note: "4 min easy between" } ] },
  { day: "Sun", title: "Rest", focus: "Full recovery", mins: 0, type: "rest", exercises: [] },
];

export const sleepNights = [
  { d: "Tue", h: 7.4, deep: 82, rem: 96, hrv: 61 }, { d: "Wed", h: 6.8, deep: 64, rem: 82, hrv: 54 }, { d: "Thu", h: 7.9, deep: 98, rem: 104, hrv: 66 },
  { d: "Fri", h: 7.1, deep: 76, rem: 90, hrv: 58 }, { d: "Sat", h: 8.2, deep: 104, rem: 112, hrv: 70 }, { d: "Sun", h: 7.6, deep: 90, rem: 100, hrv: 64 }, { d: "Mon", h: 7.5, deep: 88, rem: 98, hrv: 63 },
];
export const sleepProtocol = [
  { t: "Fixed wake time", d: "Wake within 30 minutes of 6:30 am every day, including weekends.", when: "Morning" },
  { t: "Morning light", d: "10 minutes outside within an hour of waking to anchor your body clock.", when: "Morning" },
  { t: "Caffeine cut-off", d: "Last coffee before 1 pm. Caffeine has a 5 to 6 hour half-life.", when: "Afternoon" },
  { t: "Finish eating earlier", d: "Aim to finish your evening meal around 3 hours before bed.", when: "Evening" },
  { t: "Wind-down", d: "Dim lights and screens 60 minutes before bed. Room at 17 to 19 °C.", when: "Night" },
];

export const coachSeed = [
  { who: "coach", text: "Hi, I'm Velu, your AI wellness coach. I can explain what a marker measures, help you plan meals, training and sleep around your goals, and suggest questions to take to your doctor. I can't diagnose or interpret your results medically." },
];
export const coachReplies: [RegExp, string][] = [
  [/ferritin|iron/i, "Ferritin is a protein that stores iron, and labs often use it as an indicator of iron stores. Your result of 24 ng/mL is shown as below the example laboratory range of 30 to 300. I can't tell you what that means for you, so it's worth discussing with your GP, who can consider your history and decide whether any follow-up is needed. Things that can generally influence it include dietary iron, blood loss, absorption and inflammation."],
  [/leucine|amino|protein|muscle/i, "Leucine is an essential amino acid you get from protein foods such as dairy, eggs, meat, fish and legumes. Your meal plan spreads protein across four meals, which is a common general approach to protein distribution. Your Nutrition page shows your intake against general reference targets."],
  [/sleep|hrv|recovery/i, "Your 7-night average is 7.5 hours with an average HRV of 62 ms. HRV varies a lot between people, so your own trend over time is more useful than comparing with others. Habits generally associated with steadier sleep include a consistent wake time, morning light and finishing caffeine earlier in the day."],
  [/apob|cholesterol|ldl|heart/i, "ApoB counts cholesterol-carrying particles in the blood. Your latest result of 62 mg/dL sits inside the example laboratory range of 40 to 130, and your previous result was 74. For what this means for your heart health, your doctor is the right person to ask, and I can help you write down questions for that appointment."],
  [/glucose|insulin|sugar|carb|hba1c/i, "Fasting glucose, fasting insulin and HbA1c describe different parts of how the body handles sugar. Yours are all within the example laboratory ranges shown. General lifestyle factors associated with these markers include diet, activity, sleep and body composition. Your doctor can tell you how they fit with your overall health."],
  [/meal|eat|food|diet|shopping/i, "Your plan targets 2,640 kcal, 168 g protein and 38 g fibre. The Nutrition page has this week's seven days, a shopping list and tracking for amino acid and micronutrient intake against general reference targets."],
  [/train|workout|run|lift|exercise|gym/i, "This week has three strength sessions, two zone 2 sessions and a recovery day, built around your goal and your recovery data. You can tick off exercises and log each session on the Training page."],
  [/doctor|gp|appointment|question/i, "Good idea. On your Overview page, the \"For your next appointment\" card lists anything outside the example laboratory range, with general questions you could take along."],
  [/diagnos|medic|treat|supplement|dose|dosage/i, "That's a question for your doctor or an accredited practising dietitian. I can explain what a marker measures and help with general nutrition, training and sleep habits, but I can't diagnose, recommend medication or supplements, or give treatment advice."],
];
export const coachFallback = "I can explain what a biomarker measures, help with meal, training and sleep planning, and suggest questions for your doctor. I can't interpret results medically or give treatment advice. Try asking about a marker, your sleep, or this week's meals.";
