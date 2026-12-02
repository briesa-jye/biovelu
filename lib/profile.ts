"use client";
import { useLocal } from "./store";

export type Profile = {
  dob: string;
  sex: "female" | "male" | "unspecified" | "";
  units: "metric" | "imperial";
  heightCm: number | null;
  weightKg: number | null;
  startKg: number | null;
  bodyFat: number | null;
  goals: string[];
  trainingTypes: string[];
  daysPerWeek: number;
  experience: "beginner" | "intermediate" | "advanced" | "";
  jobActivity: string;
  diet: string;
  sleepHours: number | null;
  targetKg: number | null;
  timeframe: string;
  fitnessNow: number;
  fitnessTarget: number;
  achieve: string[];
  trainDays: number;
  sessionMins: number;
  equipment: string;
  limits: string;
};

export const emptyProfile: Profile = {
  dob: "", sex: "", units: "metric", heightCm: null, weightKg: null, startKg: null, bodyFat: null,
  goals: [], trainingTypes: [], daysPerWeek: 3, experience: "", jobActivity: "", diet: "", sleepHours: null,
  targetKg: null, timeframe: "12 weeks", fitnessNow: 2, fitnessTarget: 4, achieve: [], trainDays: 4, sessionMins: 45, equipment: "", limits: "",
};

export const fitnessLabels = ["Just starting", "Building a base", "Regularly active", "Strong and fit", "Athletic"];
export const timeframes: [string, number | null][] = [["8 weeks", 8], ["12 weeks", 12], ["6 months", 26], ["12 months", 52], ["No deadline", null]];
export const goalChoices = ["Longevity", "Fat loss", "Muscle & strength", "Endurance", "Hormone health", "Sleep & stress", "Gut health", "Heart & metabolic"];
export const trainingChoices = ["Strength training", "Running", "Cycling", "Swimming", "HIIT or classes", "Yoga or Pilates", "Team sport", "Walking", "Not training yet"];
export const achieveChoices = ["Lose body fat", "Build muscle", "Get stronger", "Run a 5K or 10K", "Run a half or full marathon", "Improve sleep", "More daily energy", "Reduce stress", "Understand my blood tests", "Track my health long term"];

export const lbToKg = (lb: number) => lb * 0.45359237;
export const kgToLb = (kg: number) => kg / 0.45359237;
export const ftInToCm = (ft: number, inch: number) => (ft * 12 + inch) * 2.54;
export const cmToFtIn = (cm: number): [number, number] => { const t = cm / 2.54; return [Math.floor(t / 12), Math.round(t % 12)]; };

export function weeksFor(timeframe: string): number | null {
  return timeframes.find(([l]) => l === timeframe)?.[1] ?? null;
}

/** Weekly change and a gentle pace note. Educational only. */
export function paceInfo(p: Pick<Profile, "weightKg" | "targetKg" | "timeframe">) {
  if (!p.weightKg || !p.targetKg) return null;
  const diff = p.targetKg - p.weightKg;
  const weeks = weeksFor(p.timeframe);
  if (!weeks || diff === 0) return { diff, weeks, perWeek: null as number | null, fast: false };
  const perWeek = diff / weeks;
  const pct = Math.abs(perWeek) / p.weightKg;
  // Commonly cited sustainable pace is up to about 1% of body weight per week.
  return { diff, weeks, perWeek, fast: pct > 0.01 };
}

export function useProfile() {
  return useLocal<Profile>("profile", emptyProfile);
}
