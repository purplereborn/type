export interface IWaterEntry {
  source: "app" | "apple_health" | "google_fit";
  amount_ml: number;
  created_at: string;
}
