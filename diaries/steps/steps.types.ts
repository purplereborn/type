export interface IStepEntry {
  source:
    | "app"
    | "apple_health"
    | "google_fit"
    | "fitbit"
    | "garmin"
    | "withings";
  total_steps: number;
  kcal: number;
  updated_at: string;
}
