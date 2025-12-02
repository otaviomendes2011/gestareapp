export type JourneyType = 'pregnant' | 'postpartum' | null;

export interface UserProfile {
  journey: JourneyType;
  // Pregnant specific
  gestationWeek?: number;
  objectives?: string[];
  restrictions?: string[];
  preferences?: string[];
  // Postpartum specific
  birthType?: 'normal' | 'cesarean';
  postpartumWeeks?: number;
  breastfeeding?: boolean;
  postpartumGoals?: string[];
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  prepTime: string;
  servings: number;
  calories: number;
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'dessert' | 'craving';
  journey: 'pregnant' | 'postpartum' | 'both';
  ingredients: string[];
  instructions: string[];
  tags: string[];
}

export interface MealPlan {
  day: string;
  meals: {
    breakfast: Recipe;
    morningSnack: Recipe;
    lunch: Recipe;
    afternoonSnack: Recipe;
    dinner: Recipe;
  };
}

export interface ShoppingItem {
  id: string;
  name: string;
  category: string;
  checked: boolean;
}
