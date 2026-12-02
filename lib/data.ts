// Illustrative demo data for the Biovelu platform. Not real medical results.

export type Marker = {
  id: string; name: string; cat: string; value: number; unit: string;
  lo: number; hi: number; optLo: number; optHi: number; prev: number; why: string; fix: string;
};
export type Status = "optimal" | "watch" | "out";

export const categories = ["All", "Lipids", "Metabolic", "Inflammation", "Iron & vitamins", "Hormones", "Amino acids"] as const;

export const markers: Marker[] = [
  { id: "apob", name: "Apolipoprotein B", cat: "Lipids", value: 62, unit: "mg/dL", lo: 40, hi: 130, optLo: 40, optHi: 80, prev: 74, why: "ApoB counts the particles that can enter artery walls. It predicts cardiovascular risk better than LDL-C alone.", fix: "Keep saturated fat low, 30 g+ fibre a day, and repeat in 12 weeks." },
  { id: "ldl", name: "LDL cholesterol", cat: "Lipids", value: 98, unit: "mg/dL", lo: 0, hi: 130, optLo: 0, optHi: 100, prev: 112, why: "Falling steadily since your last panel, in line with your ApoB.", fix: "Maintain current fibre and olive oil intake." },
  { id: "hdl", name: "HDL cholesterol", cat: "Lipids", value: 58, unit: "mg/dL", lo: 40, hi: 100, optLo: 50, optHi: 90, prev: 55, why: "Helps carry cholesterol back to the liver. Responds well to aerobic training.", fix: "Keep zone 2 sessions at 3 per week." },
  { id: "tg", name: "Triglycerides", cat: "Lipids", value: 142, unit: "mg/dL", lo: 0, hi: 150, optLo: 0, optHi: 100, prev: 165, why: "Within the lab range but above the optimal ceiling. Closely tied to refined carbs, alcohol and insulin.", fix: "Move refined carbs away from evenings and add two oily-fish meals a week." },
  { id: "lpa", name: "Lipoprotein(a)", cat: "Lipids", value: 18, unit: "nmol/L", lo: 0, hi: 75, optLo: 0, optHi: 30, prev: 18, why: "Largely genetic and stable across life. Yours is low.", fix: "No action needed. Retest only once in a lifetime unless advised." },
  { id: "hba1c", name: "HbA1c", cat: "Metabolic", value: 5.1, unit: "%", lo: 4, hi: 5.6, optLo: 4.6, optHi: 5.3, prev: 5.3, why: "Average blood glucose over about three months.", fix: "On track. Keep post-meal walks." },
  { id: "glu", name: "Fasting glucose", cat: "Metabolic", value: 92, unit: "mg/dL", lo: 70, hi: 99, optLo: 72, optHi: 90, prev: 95, why: "Normal, but trending slightly above the optimal band.", fix: "Walk 10 minutes after your largest meal and front-load protein at breakfast." },
  { id: "ins", name: "Fasting insulin", cat: "Metabolic", value: 9.4, unit: "µIU/mL", lo: 2, hi: 25, optLo: 2, optHi: 6, prev: 11.2, why: "Early signal of insulin resistance, often visible years before glucose moves.", fix: "Resistance training 3x a week and fibre before carbs at meals." },
  { id: "homa", name: "HOMA-IR", cat: "Metabolic", value: 2.1, unit: "", lo: 0, hi: 2.5, optLo: 0, optHi: 1.5, prev: 2.6, why: "Calculated from fasting glucose and insulin. Improving.", fix: "Continue the current plan." },
  { id: "crp", name: "hs-CRP", cat: "Inflammation", value: 0.8, unit: "mg/L", lo: 0, hi: 3, optLo: 0, optHi: 1, prev: 1.4, why: "Marker of systemic inflammation. Low is good.", fix: "Keep sleep above 7 hours and omega-3 intake steady." },
  { id: "hcy", name: "Homocysteine", cat: "Inflammation", value: 11.8, unit: "µmol/L", lo: 5, hi: 15, optLo: 5, optHi: 9, prev: 12.6, why: "Elevated levels point to low B12, folate or B6 status.", fix: "Add leafy greens and eggs. Consider a methylated B-complex after speaking to your GP." },
  { id: "fer", name: "Ferritin", cat: "Iron & vitamins", value: 24, unit: "ng/mL", lo: 30, hi: 300, optLo: 50, optHi: 150, prev: 31, why: "Your iron stores are below the lab range. Low ferritin can cause fatigue and poor recovery before anaemia appears.", fix: "Pair iron-rich meals with vitamin C, avoid coffee within an hour of them, and discuss supplementation with your GP." },
  { id: "tsat", name: "Transferrin saturation", cat: "Iron & vitamins", value: 22, unit: "%", lo: 20, hi: 50, optLo: 25, optHi: 45, prev: 25, why: "How full your iron carriers are. Confirms the ferritin picture.", fix: "Follow the iron plan and retest in 8 to 12 weeks." },
  { id: "vitd", name: "Vitamin D (25-OH)", cat: "Iron & vitamins", value: 62, unit: "nmol/L", lo: 50, hi: 125, optLo: 75, optHi: 125, prev: 58, why: "Adequate but below the range linked to better bone and immune health.", fix: "15 minutes of midday sun where possible. Discuss 1,000 to 2,000 IU with your GP." },
  { id: "b12", name: "Vitamin B12", cat: "Iron & vitamins", value: 480, unit: "pmol/L", lo: 150, hi: 700, optLo: 400, optHi: 700, prev: 455, why: "Healthy status.", fix: "No change needed." },
  { id: "tsh", name: "TSH", cat: "Hormones", value: 2.1, unit: "mIU/L", lo: 0.4, hi: 4, optLo: 0.5, optHi: 2.5, prev: 2.3, why: "Thyroid-stimulating hormone is in a healthy range.", fix: "No change needed." },
  { id: "test", name: "Total testosterone", cat: "Hormones", value: 17.5, unit: "nmol/L", lo: 8.6, hi: 29, optLo: 15, optHi: 27, prev: 16.2, why: "Healthy and rising with training and better sleep.", fix: "Keep resistance training and sleep consistent." },
  { id: "cort", name: "Cortisol (morning)", cat: "Hormones", value: 410, unit: "nmol/L", lo: 170, hi: 500, optLo: 250, optHi: 450, prev: 440, why: "Healthy morning peak.", fix: "No change needed." },
  { id: "leu", name: "Leucine", cat: "Amino acids", value: 118, unit: "µmol/L", lo: 75, hi: 200, optLo: 130, optHi: 200, prev: 112, why: "Leucine is the key trigger for muscle protein synthesis. Yours sits just below the level that supports muscle retention.", fix: "Aim for 2.5 to 3 g leucine per meal: roughly 30 g of whey, eggs or lean meat." },
  { id: "ile", name: "Isoleucine", cat: "Amino acids", value: 62, unit: "µmol/L", lo: 40, hi: 120, optLo: 55, optHi: 100, prev: 60, why: "Branched-chain amino acid supporting energy and glucose uptake.", fix: "Maintain current protein diversity." },
  { id: "val", name: "Valine", cat: "Amino acids", value: 210, unit: "µmol/L", lo: 150, hi: 310, optLo: 200, optHi: 300, prev: 205, why: "Third branched-chain amino acid. Balanced.", fix: "No change needed." },
  { id: "lys", name: "Lysine", cat: "Amino acids", value: 165, unit: "µmol/L", lo: 110, hi: 230, optLo: 140, optHi: 220, prev: 160, why: "Supports collagen and carnitine synthesis.", fix: "No change needed." },
  { id: "trp", name: "Tryptophan", cat: "Amino acids", value: 48, unit: "µmol/L", lo: 35, hi: 80, optLo: 45, optHi: 75, prev: 50, why: "Precursor to serotonin and melatonin.", fix: "Keep a protein-rich dinner and consistent sleep timing." },
  { id: "tau", name: "Taurine", cat: "Amino acids", value: 38, unit: "µmol/L", lo: 30, hi: 100, optLo: 50, optHi: 100, prev: 42, why: "Supports cardiovascular and mitochondrial health. Below the optimal band.", fix: "Add shellfish or fish twice a week." },
  { id: "gly", name: "Glycine", cat: "Amino acids", value: 240, unit: "µmol/L", lo: 180, hi: 400, optLo: 250, optHi: 400, prev: 232, why: "Supports sleep depth and collagen. Slightly low.", fix: "Bone broth, collagen or gelatin in the evening." },
];

export function status(m: Marker): Status {
  if (m.value < m.lo || m.value > m.hi) return "out";
  if (m.value < m.optLo || m.value > m.optHi) return "watch";
  return "optimal";
}
export function position(m: Marker): number {
  const span = m.hi - m.lo || 1;
  const min = m.lo - span * 0.35;
  const max = m.hi + span * 0.35;
  return Math.max(2, Math.min(98, ((m.value - min) / (max - min)) * 100));
}
export function band(m: Marker): { left: number; width: number } {
  const span = m.hi - m.lo || 1;
  const min = m.lo - span * 0.35;
  const max = m.hi + span * 0.35;
  const l = ((m.optLo - min) / (max - min)) * 100;
  const r = ((m.optHi - min) / (max - min)) * 100;
  return { left: Math.max(0, l), width: Math.max(4, r - l) };
}
export const statusLabel: Record<Status, string> = { optimal: "Optimal", watch: "Watch", out: "Out of range" };

export const counts = () => {
  const c = { optimal: 0, watch: 0, out: 0 };
  markers.forEach((m) => c[status(m)]++);
  return c;
};

export const priorities = [
  { id: "fer", title: "Rebuild your iron stores", body: "Ferritin is 24 ng/mL, below the lab range. This is the biggest drag on your energy and recovery.", impact: "High", href: "/dashboard/biomarkers" },
  { id: "leu", title: "Close the leucine gap", body: "Leucine is 118 µmol/L. Three protein-rich meals with 2.5 g+ leucine each will support muscle and recovery.", impact: "High", href: "/dashboard/nutrition" },
  { id: "ins", title: "Bring fasting insulin down", body: "9.4 µIU/mL, improving from 11.2. Resistance training and fibre-first meals keep it moving.", impact: "Medium", href: "/dashboard/training" },
  { id: "tg", title: "Shift triglycerides under 100", body: "142 mg/dL. Cut refined carbs in the evening and add oily fish twice a week.", impact: "Medium", href: "/dashboard/nutrition" },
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
    { slot: "Breakfast", name: "Greek yoghurt bowl, berries, oats, pumpkin seeds", kcal: 520, p: 42, note: "Front-loads protein and fibre for steadier glucose." },
    { slot: "Lunch", name: "Chicken, quinoa and spinach bowl with lemon and olive oil", kcal: 680, p: 52, note: "Vitamin C from lemon lifts iron absorption." },
    { slot: "Snack", name: "Apple and whey shake", kcal: 290, p: 30, note: "Leucine top-up after training." },
    { slot: "Dinner", name: "Baked salmon, sweet potato, broccoli", kcal: 760, p: 46, note: "Oily fish for omega-3 and taurine." },
  ],
  [
    { slot: "Breakfast", name: "Three-egg omelette, spinach, sourdough", kcal: 560, p: 38, note: "Eggs bring leucine, B12 and glycine." },
    { slot: "Lunch", name: "Lean beef, lentil and roasted veg salad", kcal: 700, p: 50, note: "Haem iron plus plant iron with vitamin C." },
    { slot: "Snack", name: "Cottage cheese, walnuts, kiwi", kcal: 300, p: 28, note: "Casein for slower amino acid release." },
    { slot: "Dinner", name: "Prawn and brown rice stir-fry with greens", kcal: 700, p: 44, note: "Shellfish is a top taurine source." },
  ],
  [
    { slot: "Breakfast", name: "Overnight oats with whey, chia and banana", kcal: 540, p: 40, note: "Pre-training fuel, easy to digest." },
    { slot: "Lunch", name: "Turkey, avocado and hummus wrap with salad", kcal: 650, p: 48, note: "Tryptophan-rich, good for sleep later." },
    { slot: "Snack", name: "Edamame and dark chocolate", kcal: 280, p: 22, note: "Magnesium and plant protein." },
    { slot: "Dinner", name: "Slow-cooked chicken and bone broth stew with root veg", kcal: 780, p: 52, note: "Glycine from broth supports deeper sleep." },
  ],
  [
    { slot: "Breakfast", name: "Smoked salmon, avocado and eggs on rye", kcal: 600, p: 40, note: "Omega-3 and B12 together." },
    { slot: "Lunch", name: "Tuna, white bean and tomato salad", kcal: 620, p: 50, note: "Fibre first to blunt the glucose rise." },
    { slot: "Snack", name: "Greek yoghurt and almonds", kcal: 260, p: 24, note: "Calcium and protein." },
    { slot: "Dinner", name: "Beef and vegetable chilli with brown rice", kcal: 800, p: 54, note: "Iron-rich, pair with orange or peppers." },
  ],
  [
    { slot: "Breakfast", name: "Protein pancakes, blueberries, yoghurt", kcal: 560, p: 42, note: "Weekend carb refuel." },
    { slot: "Lunch", name: "Grilled chicken, farro and roasted pepper plate", kcal: 680, p: 52, note: "Vitamin C from peppers." },
    { slot: "Snack", name: "Whey shake and a banana", kcal: 280, p: 28, note: "Post-training leucine." },
    { slot: "Dinner", name: "Miso cod, soba and bok choy", kcal: 720, p: 46, note: "Light dinner, easier on sleep." },
  ],
  [
    { slot: "Breakfast", name: "Shakshuka with feta and sourdough", kcal: 560, p: 34, note: "Tomato and egg, rich in lycopene and leucine." },
    { slot: "Lunch", name: "Lamb, chickpea and herb bowl", kcal: 740, p: 48, note: "Iron and zinc." },
    { slot: "Snack", name: "Cottage cheese and pineapple", kcal: 240, p: 26, note: "Quick protein." },
    { slot: "Dinner", name: "Sea bass, new potatoes and green beans", kcal: 720, p: 46, note: "Light, high-protein." },
  ],
  [
    { slot: "Breakfast", name: "Veggie scramble, avocado and toast", kcal: 540, p: 34, note: "Rest-day breakfast." },
    { slot: "Lunch", name: "Chicken soup with barley and greens", kcal: 600, p: 46, note: "Gentle on digestion." },
    { slot: "Snack", name: "Skyr, honey and walnuts", kcal: 280, p: 26, note: "Evening casein." },
    { slot: "Dinner", name: "Roast chicken, roasted veg and lentils", kcal: 780, p: 54, note: "Sunday family dinner, iron-friendly." },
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
  { t: "Glycine-rich dinner", d: "Finish eating 3 hours before bed. Bone broth or collagen helps deeper sleep.", when: "Evening" },
  { t: "Wind-down", d: "Dim lights and screens 60 minutes before bed. Room at 17 to 19 °C.", when: "Night" },
];

export const coachSeed = [
  { who: "coach", text: "Hi! I have your latest blood panel, DEXA scan and 90 days of Garmin data. Ask me anything about your results or plan." },
];
export const coachReplies: [RegExp, string][] = [
  [/ferritin|iron|tired|fatigue|energy/i, "Your ferritin is 24 ng/mL, below the lab range of 30, and transferrin saturation is 22%. That pattern fits low iron stores, which commonly show up as fatigue and slow recovery. Pair iron-rich meals with vitamin C, keep coffee an hour away from them, and talk to your GP about testing and supplementation. I'll remind you to retest in 8 to 12 weeks."],
  [/leucine|protein|muscle/i, "Your plasma leucine is 118 µmol/L, just under the 130 you want for muscle retention. Your meal plan now puts 2.5 to 3 g of leucine in each main meal (about 30 g of whey, eggs or lean meat). Your next panel should show whether it moved."],
  [/sleep|hrv|recovery/i, "Your HRV averages 62 ms this week, up from 55 last month, and deep sleep is averaging 86 minutes. Your lowest night followed a late dinner and a late workout. The sleep protocol puts dinner 3 hours before bed and caffeine before 1 pm."],
  [/apob|cholesterol|ldl|heart/i, "ApoB is 62 mg/dL, down from 88 in January and now in the optimal band. LDL-C is 98 mg/dL. Triglycerides at 142 are the one lipid still above optimal. Cut evening refined carbs and add oily fish twice a week."],
  [/glucose|insulin|sugar|carb/i, "Fasting glucose is 92 mg/dL and fasting insulin is 9.4 µIU/mL, improving from 11.2. A 10-minute walk after your biggest meal and fibre before carbs are the two cheapest levers."],
  [/meal|eat|food|diet/i, "Your plan targets 2,640 kcal, 168 g protein and 38 g fibre. Check the Nutrition page for this week's seven days, including amino acid and micronutrient targets."],
  [/train|workout|run|lift|exercise/i, "You have three strength sessions, two zone 2 sessions and a recovery day this week. Your HRV is trending up, so the Friday power session stays as planned."],
];
export const coachFallback = "Good question. Based on your latest data, the three things moving your goal most right now are iron stores, leucine intake and fasting insulin. Ask me about any of those, your sleep, or your lipids and I'll go deeper. I'm an educational tool, so please check significant changes with your doctor.";
