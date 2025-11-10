import { IActivitiyEntry } from "./activities/activities.types";
import { IFoodEntry } from "./foods/foods.types";
import { IStepEntry } from "./steps/steps.types";
import { IWaterEntry } from "./waters/waters.types";
import { IWeightEntry } from "./weights/weights.types";

export interface IDiary {
  date: string;
  foods?: IFoodEntry[];
  activities: IActivitiyEntry[];
  steps: IStepEntry;
  waters: IWaterEntry[];
  weights: IWeightEntry;
}
