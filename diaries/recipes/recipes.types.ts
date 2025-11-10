type RecipeCategory = {
  recipe_category_name: string;
  recipe_category_url: string;
};

type RecipeServingSizeFS = {
  serving_size: string;
  calories: string;
  carbohydrate: string;
  protein: string;
  fat: string;
  saturated_fat?: string;
  polyunsaturated_fat?: string;
  monounsaturated_fat?: string;
  trans_fat?: string;
  cholesterol?: string;
  sodium?: string;
  potassium?: string;
  fiber?: string;
  sugar?: string;
  vitamin_a?: string;
  vitamin_c?: string;
  calcium?: string;
  iron?: string;
};

type RecipeServingSize = {
  serving_size: string;
  calories: number;
  carbohydrate: number;
  protein: number;
  fat: number;
  saturated_fat?: number;
  polyunsaturated_fat?: number;
  monounsaturated_fat?: number;
  trans_fat?: number;
  cholesterol?: number;
  sodium?: number;
  potassium?: number;
  fiber?: number;
  sugar?: number;
  vitamin_a?: number;
  vitamin_c?: number;
  calcium?: number;
  iron?: number;
};

type RecipeDirectionFS = {
  direction_description: string;
  direction_number: string;
};

type RecipeDirection = {
  direction_description: string;
  direction_number: number;
};

type RecipeIngredientFS = {
  food_id: string;
  food_name: string;
  ingredient_description: string;
  ingredient_url: string;
  measurement_description: string;
  number_of_units: string;
  serving_id: string;
};

type RecipeIngredient = {
  food_id: string;
  food_name: string;
  ingredient_description: string;
  ingredient_url: string;
  measurement_description: string;
  number_of_units: number;
  serving_id: string;
};

type RecipeTypes = {
  recipe_type: string[];
};

type RecipeCategories = {
  recipe_category: RecipeCategory[];
};

type RecipeImages = {
  recipe_image: string[] | string;
};

type RecipeServingSizes = {
  serving: RecipeServingSize;
};

type RecipeServingSizesFS = {
  serving: RecipeServingSizeFS;
};

type RecipeIngredients = {
  ingredient: RecipeIngredient[];
};

type RecipeIngredientsFS = {
  ingredient: RecipeIngredientFS[];
};

type RecipeDirectionsFS = {
  direction: RecipeDirectionFS[];
};

type RecipeDirections = {
  direction: RecipeDirection[];
};

export interface IRecipeEntryFS {
  recipe_id: string;
  recipe_name: string;
  recipe_url: string;
  recipe_description?: string;
  number_of_servings: string;
  grams_per_portion?: string;
  preparation_time_min?: string;
  cooking_time_min?: string;
  rating?: string;

  recipe_types?: RecipeTypes;
  recipe_categories?: RecipeCategories;
  recipe_images?: RecipeImages;
  serving_sizes: RecipeServingSizesFS;
  ingredients: RecipeIngredientsFS;
  directions: RecipeDirectionsFS;
}

export interface IRecipeEntry {
  recipe_id: string;
  recipe_name: string;
  recipe_url: string;
  recipe_description?: string;
  number_of_servings: number;
  grams_per_portion?: number;
  preparation_time_min?: number;
  cooking_time_min?: number;
  rating?: number;

  recipe_types?: RecipeTypes;
  recipe_categories?: RecipeCategories;
  recipe_images?: RecipeImages;
  serving_sizes: RecipeServingSizes;
  ingredients: RecipeIngredients;
  directions: RecipeDirections;
  created_at: string;
}
