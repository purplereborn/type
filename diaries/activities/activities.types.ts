export interface IActivitiyEntry {
  source: "app" | "apple_health" | "google_fit" | "custom";
  weight_kg: number;
  name: string;
  duration_min: number;
  met: number | null;
  kcal: number;
  created_at: string;
}
