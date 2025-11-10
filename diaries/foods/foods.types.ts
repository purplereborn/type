type ImageType = "0" | "1"; // 0 = Standard, 1 = Isolated
type TernaryValue = "1" | "0" | "-1"; // 1 = True, 0 = False, -1 = Unknown

type FoodImage = {
  image_url: string;
  image_type: ImageType;
};

type Allergen = {
  id: string;
  name: string;
  value: TernaryValue;
};

type Preference = {
  id: string;
  name: string;
  value: TernaryValue;
};

type IFoodImages = {
  food_image: FoodImage[];
};

type IFoodType = "Generic" | "Brand";

interface IFoodSubCategories {
  food_sub_category: string[];
}

type IFoodAttributes = {
  allergens?: {
    allergen: Allergen[];
  };
  preferences?: {
    preference: Preference[];
  };
};

interface IServingFS {
  serving_id: string; // Note: serving_id can be "0" for derived servings (100g/100ml/1oz)
  serving_description: string;
  serving_url?: string; // Optional for derived servings (serving_id = "0")
  metric_serving_amount: string;
  metric_serving_unit: string;
  number_of_units: string;
  measurement_description: string;

  // Core nutrition values (all required)
  calories: string;
  carbohydrate: string;
  protein: string;
  fat: string;

  saturated_fat?: string;
  polyunsaturated_fat?: string;
  monounsaturated_fat?: string;
  cholesterol?: string;
  sodium?: string;
  potassium?: string;
  fiber?: string;
  sugar?: string;

  vitamin_a?: string;
  vitamin_c?: string;
  calcium?: string;
  iron?: string;

  is_default?: string;
  trans_fat?: string;
  added_sugars?: string;
  vitamin_d?: string;
}

interface IServing {
  serving_id: string;
  serving_description: string;
  serving_url?: string;
  metric_serving_amount: number;
  metric_serving_unit: string;
  number_of_units: number;
  measurement_description: string;

  calories: number;
  carbohydrate: number;
  protein: number;
  fat: number;

  saturated_fat?: number;
  polyunsaturated_fat?: number;
  monounsaturated_fat?: number;
  cholesterol?: number;
  sodium?: number;
  potassium?: number;
  fiber?: number;
  sugar?: number;

  vitamin_a?: number;
  vitamin_c?: number;
  calcium?: number;
  iron?: number;

  is_default?: number;
  trans_fat?: number;
  added_sugars?: number;
  vitamin_d?: number;
}

interface IServingsFS {
  serving: IServingFS[];
}

interface IServings {
  serving: IServing[];
}

export interface IFoodEntryFS {
  food_id: string;
  food_name: string;
  food_type: IFoodType;
  food_url: string;
  brand_name?: string;

  food_sub_categories?: IFoodSubCategories;
  food_images?: IFoodImages;
  food_attributes?: IFoodAttributes;

  servings: IServingsFS;
}

export interface IFoodEntry {
  food_id: string;
  food_name: string;
  food_type: IFoodType;
  food_url: string;
  brand_name?: string;

  food_sub_categories?: IFoodSubCategories;
  food_images?: IFoodImages;
  food_attributes?: IFoodAttributes;

  servings: IServings;
  created_at: string;
}
