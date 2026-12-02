// Catalogue of connectable data sources.
// `auth: "oauth"` providers use a server-side OAuth 2.0 flow (see app/api/integrations).
// `auth: "device"` providers (Apple Health) live on the phone and need the Biovelu iOS app or a file import.
// `auth: "file"` sources are imported from exported files.
//
// IMPORTANT: authorize/token URLs and scopes below are starting points taken from each provider's public
// developer docs. Confirm every value against the provider's current docs when you register your app.

export type DataType = "sleep" | "recovery" | "workouts" | "heart" | "body" | "glucose" | "steps";

export const dataTypeInfo: Record<DataType, { label: string; hint: string }> = {
  sleep: { label: "Sleep", hint: "Duration, sleep stages and timing" },
  recovery: { label: "Recovery and HRV", hint: "Heart rate variability, resting heart rate, readiness" },
  workouts: { label: "Workouts", hint: "Sessions, duration, intensity and training load" },
  heart: { label: "Heart rate", hint: "Continuous and resting heart rate" },
  body: { label: "Body measurements", hint: "Weight, body composition and temperature" },
  steps: { label: "Daily activity", hint: "Steps, distance and active minutes" },
  glucose: { label: "Glucose", hint: "Continuous glucose readings" },
};

export type Provider = {
  id: string;
  name: string;
  tag: string;
  blurb: string;
  auth: "oauth" | "device" | "file";
  data: DataType[];
  /** colour for the monogram tile */
  tint: string;
  availability: "ready" | "approval" | "app";
  availabilityNote?: string;
  oauth?: { authorizeUrl: string; tokenUrl: string; scopes: string[]; pkce?: boolean; scopeSeparator?: " " | "," };
  docs: string;
};

export const providers: Provider[] = [
  {
    id: "whoop", name: "Whoop", tag: "Strap", blurb: "Strain, recovery, sleep performance and workouts.", auth: "oauth",
    data: ["sleep", "recovery", "workouts", "heart", "body"], tint: "#e8f5b8", availability: "ready",
    oauth: { authorizeUrl: "https://api.prod.whoop.com/oauth/oauth2/auth", tokenUrl: "https://api.prod.whoop.com/oauth/oauth2/token", scopes: ["offline", "read:recovery", "read:cycles", "read:sleep", "read:workout", "read:profile", "read:body_measurement"], scopeSeparator: " " },
    docs: "https://developer.whoop.com",
  },
  {
    id: "oura", name: "Oura", tag: "Ring", blurb: "Sleep stages, readiness, temperature and HRV.", auth: "oauth",
    data: ["sleep", "recovery", "heart", "steps", "workouts"], tint: "#dff0ff", availability: "ready",
    oauth: { authorizeUrl: "https://cloud.ouraring.com/oauth/authorize", tokenUrl: "https://api.ouraring.com/oauth/token", scopes: ["email", "personal", "daily", "heartrate", "workout", "session"], scopeSeparator: " " },
    docs: "https://cloud.ouraring.com/docs",
  },
  {
    id: "garmin", name: "Garmin", tag: "Watch", blurb: "Training load, VO2 max, HRV, sleep and activities.", auth: "oauth",
    data: ["sleep", "recovery", "workouts", "heart", "steps", "body"], tint: "#e9f0f5", availability: "approval",
    availabilityNote: "Garmin requires an approved developer application before real data can flow.",
    oauth: { authorizeUrl: "https://connect.garmin.com/oauth2Confirm", tokenUrl: "https://diauth.garmin.com/di-oauth2-service/oauth/token", scopes: [], pkce: true },
    docs: "https://developer.garmin.com/gc-developer-program/",
  },
  {
    id: "fitbit", name: "Fitbit", tag: "Tracker", blurb: "Sleep, activity, heart rate and body measurements.", auth: "oauth",
    data: ["sleep", "heart", "steps", "workouts", "body", "recovery"], tint: "#d9f4ee", availability: "ready",
    oauth: { authorizeUrl: "https://www.fitbit.com/oauth2/authorize", tokenUrl: "https://api.fitbit.com/oauth2/token", scopes: ["activity", "heartrate", "sleep", "profile", "weight", "oxygen_saturation", "respiratory_rate", "temperature"], pkce: true, scopeSeparator: " " },
    docs: "https://dev.fitbit.com/build/reference/web-api/",
  },
  {
    id: "strava", name: "Strava", tag: "Activities", blurb: "Runs, rides, swims and training history.", auth: "oauth",
    data: ["workouts", "heart"], tint: "#ffe9d6", availability: "ready",
    oauth: { authorizeUrl: "https://www.strava.com/oauth/authorize", tokenUrl: "https://www.strava.com/oauth/token", scopes: ["read", "activity:read_all"], scopeSeparator: "," },
    docs: "https://developers.strava.com",
  },
  {
    id: "apple", name: "Apple Health", tag: "iPhone", blurb: "Steps, workouts, sleep and heart data from your iPhone and Apple Watch.", auth: "device",
    data: ["sleep", "recovery", "workouts", "heart", "steps", "body"], tint: "#fde2ea", availability: "app",
    availabilityNote: "Apple Health lives on your phone, so it connects through the Biovelu iPhone app or a file export.",
    docs: "https://developer.apple.com/documentation/healthkit",
  },
  {
    id: "cgm", name: "Glucose monitor", tag: "CGM", blurb: "Import Libre or Dexcom exports to see glucose alongside meals and training.", auth: "file",
    data: ["glucose"], tint: "#f1e6ff", availability: "ready", docs: "https://www.dexcom.com",
  },
];

export const providerById = (id: string) => providers.find((p) => p.id === id);
