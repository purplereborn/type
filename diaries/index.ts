import { IDiary } from "./diaries.types";

const resDiaries: IDiary[] = [
  {
    date: "01-01-2026",
    foods: [],
    activities: [
      {
        source: "app",
        weight_kg: 70,
        name: "run",
        duration_min: 30,
        met: 9.8,
        kcal: 360,
        created_at: "2025-11-11T20:10:00Z",
      },
      {
        source: "custom",
        weight_kg: 70,
        name: "billiard with my friend",
        duration_min: 30,
        met: null,
        kcal: 500,
        created_at: "2025-11-11T20:10:00Z",
      },
    ],
    steps: {
      source: "google_fit",
      total_steps: 7421,
      kcal: 245,
      updated_at: "2025-11-11T20:10:00Z",
    },
    waters: [
      {
        source: "app",
        amount_ml: 600,
        created_at: "2025-11-11T08:00:00Z",
      },
      {
        source: "app",
        amount_ml: 300,
        created_at: "2025-11-11T14:20:00Z",
      },
    ],
    weights: {
      value_kg: 64.8,
      created_at: "2025-11-11T14:20:00Z",
      updated_at: "2025-11-11T20:05:00Z",
    },
  },
];
