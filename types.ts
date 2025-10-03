
export interface WorkoutExercise {
  name: string;
  sets: string;
  reps: string;
  rest: string;
}

export interface DailyWorkout {
  day: number;
  focus: string;
  exercises: WorkoutExercise[];
}

export interface WorkoutPlan {
  title: string;
  description: string;
  schedule: DailyWorkout[];
}

export interface Meal {
    name: string;
    description: string;
    calories: number;
}

export interface DailyMealPlan {
    day: string;
    meals: {
        breakfast: Meal;
        lunch: Meal;
        dinner: Meal;
        snacks: Meal[];
    };
    total_calories: number;
}

export interface MealPlanResponse {
    title: string;
    summary: string;
    weekly_plan: DailyMealPlan[];
}

export interface ExerciseDetails {
  name: string;
  description: string;
  instructions: string[];
  target_muscles: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
