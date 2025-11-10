import { IFoodEntryFS, IFoodEntry } from "./foods.types";

const foodFS: IFoodEntryFS = {
  food_id: "1641",
  food_name: "Chicken Breast",
  food_type: "Generic",
  food_sub_categories: {
    food_sub_category: ["Chicken Breast", "Chicken"],
  },
  food_url:
    "https://foods.fatsecret.com/calories-nutrition/generic/chicken-breast-ns-as-to-skin-eaten",
  food_images: {
    food_image: [
      {
        image_url:
          "https://www.foodimagedb.com/food-images/bc47e77b-3a5c-4a8e-aa6c-786646a8934a_1024x1024.png",
        image_type: "1",
      },
      {
        image_url:
          "https://www.foodimagedb.com/food-images/bc47e77b-3a5c-4a8e-aa6c-786646a8934a_400x400.png",
        image_type: "1",
      },
      {
        image_url:
          "https://www.foodimagedb.com/food-images/bc47e77b-3a5c-4a8e-aa6c-786646a8934a_72x72.png",
        image_type: "1",
      },
    ],
  },
  food_attributes: {
    allergens: {
      allergen: [
        {
          id: "850",
          name: "Milk",
          value: "0",
        },
        {
          id: "26216",
          name: "Lactose",
          value: "0",
        },
        {
          id: "51582",
          name: "Egg",
          value: "0",
        },
        {
          id: "76948",
          name: "Fish",
          value: "0",
        },
        {
          id: "102314",
          name: "Gluten",
          value: "0",
        },
        {
          id: "127680",
          name: "Nuts",
          value: "0",
        },
        {
          id: "153046",
          name: "Peanuts",
          value: "0",
        },
        {
          id: "178412",
          name: "Shellfish",
          value: "0",
        },
        {
          id: "203778",
          name: "Soy",
          value: "0",
        },
        {
          id: "279876",
          name: "Sesame",
          value: "0",
        },
      ],
    },
    preferences: {
      preference: [
        {
          id: "229144",
          name: "Vegetarian",
          value: "0",
        },
        {
          id: "254510",
          name: "Vegan",
          value: "0",
        },
      ],
    },
  },
  servings: {
    serving: [
      {
        serving_id: "50321",
        serving_description: "100 g",
        serving_url:
          "https://foods.fatsecret.com/calories-nutrition/generic/chicken-breast-ns-as-to-skin-eaten?portionid=50321&portionamount=100.000",
        metric_serving_amount: "100.000",
        metric_serving_unit: "g",
        number_of_units: "100.000",
        measurement_description: "g",
        calories: "195",
        carbohydrate: "0",
        protein: "29.55",
        fat: "7.72",
        saturated_fat: "2.172",
        polyunsaturated_fat: "1.646",
        monounsaturated_fat: "3.005",
        cholesterol: "83",
        sodium: "393",
        potassium: "243",
        fiber: "0",
        sugar: "0",
        vitamin_a: "28",
        vitamin_c: "0",
        calcium: "14",
        iron: "1.06",
      },
    ],
  },
};

const food: IFoodEntry = {
  food_id: "1641",
  food_name: "Chicken Breast",
  food_type: "Generic",
  food_sub_categories: {
    food_sub_category: ["Chicken Breast", "Chicken"],
  },
  food_url:
    "https://foods.fatsecret.com/calories-nutrition/generic/chicken-breast-ns-as-to-skin-eaten",
  food_images: {
    food_image: [
      {
        image_url:
          "https://www.foodimagedb.com/food-images/bc47e77b-3a5c-4a8e-aa6c-786646a8934a_1024x1024.png",
        image_type: "1",
      },
      {
        image_url:
          "https://www.foodimagedb.com/food-images/bc47e77b-3a5c-4a8e-aa6c-786646a8934a_400x400.png",
        image_type: "1",
      },
      {
        image_url:
          "https://www.foodimagedb.com/food-images/bc47e77b-3a5c-4a8e-aa6c-786646a8934a_72x72.png",
        image_type: "1",
      },
    ],
  },
  food_attributes: {
    allergens: {
      allergen: [
        {
          id: "850",
          name: "Milk",
          value: "0",
        },
        {
          id: "26216",
          name: "Lactose",
          value: "0",
        },
        {
          id: "51582",
          name: "Egg",
          value: "0",
        },
        {
          id: "76948",
          name: "Fish",
          value: "0",
        },
        {
          id: "102314",
          name: "Gluten",
          value: "0",
        },
        {
          id: "127680",
          name: "Nuts",
          value: "0",
        },
        {
          id: "153046",
          name: "Peanuts",
          value: "0",
        },
        {
          id: "178412",
          name: "Shellfish",
          value: "0",
        },
        {
          id: "203778",
          name: "Soy",
          value: "0",
        },
        {
          id: "279876",
          name: "Sesame",
          value: "0",
        },
      ],
    },
    preferences: {
      preference: [
        {
          id: "229144",
          name: "Vegetarian",
          value: "0",
        },
        {
          id: "254510",
          name: "Vegan",
          value: "0",
        },
      ],
    },
  },
  servings: {
    serving: [
      {
        serving_id: "50321",
        serving_description: "100 g",
        serving_url:
          "https://foods.fatsecret.com/calories-nutrition/generic/chicken-breast-ns-as-to-skin-eaten?portionid=50321&portionamount=100.000",
        metric_serving_amount: 0,
        metric_serving_unit: "g",
        number_of_units: 0,
        measurement_description: "g",
        calories: 0,
        carbohydrate: 0,
        protein: 0,
        fat: 0,
        saturated_fat: 0,
        polyunsaturated_fat: 0,
        monounsaturated_fat: 0,
        cholesterol: 0,
        sodium: 0,
        potassium: 0,
        fiber: 0,
        sugar: 0,
        vitamin_a: 0,
        vitamin_c: 0,
        calcium: 0,
        iron: 0,
      },
    ],
  },
  created_at: "2025-11-11T20:10:00Z",
};
