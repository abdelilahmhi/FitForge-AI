
import React, { useState } from 'react';
import type { MealPlanResponse } from '../types';
import { generateMealPlan } from '../services/geminiService';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Spinner } from './ui/Spinner';
import { Utensils, Zap } from './ui/Icon';

const MealPlanner: React.FC = () => {
    const [preferences, setPreferences] = useState('High protein, low carb');
    const [goal, setGoal] = useState('Weight loss');
    const [dailyCalories, setDailyCalories] = useState('2000');
    const [plan, setPlan] = useState<MealPlanResponse | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setPlan(null);
        try {
            const result = await generateMealPlan(preferences, goal, dailyCalories);
            setPlan(result);
        } catch (err) {
            setError('Failed to generate meal plan. Please try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Get AI-Powered Meal Suggestions</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                        <Input
                            label="Dietary Preferences"
                            value={preferences}
                            onChange={(e) => setPreferences(e.target.value)}
                            placeholder="e.g., Vegetarian, high protein"
                        />
                        <Input
                            label="Primary Goal"
                            value={goal}
                            onChange={(e) => setGoal(e.target.value)}
                            placeholder="e.g., Build muscle, lose weight"
                        />
                        <Input
                            label="Target Daily Calories"
                            type="number"
                            value={dailyCalories}
                            onChange={(e) => setDailyCalories(e.target.value)}
                            placeholder="e.g., 2200"
                        />
                        <Button type="submit" disabled={isLoading} className="w-full lg:w-auto">
                            {isLoading ? <><Spinner className="mr-2" /> Suggesting...</> : <><Zap className="mr-2" /> Suggest Meals</>}
                        </Button>
                    </form>
                </CardContent>
            </Card>

            {error && <p className="text-red-500 text-center">{error}</p>}

            {isLoading && (
              <div className="flex justify-center items-center flex-col text-center">
                  <Spinner size="lg" />
                  <p className="mt-2 text-lg font-semibold text-gray-700 dark:text-gray-300">Cooking up your meal plan...</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Good nutrition is on the way!</p>
              </div>
            )}

            {plan && (
                <div className="space-y-6">
                    <Card className="bg-gradient-to-r from-green-500 to-green-700 text-white">
                        <CardHeader>
                            <CardTitle className="text-2xl">{plan.title}</CardTitle>
                        </CardHeader>
                        <CardContent><p>{plan.summary}</p></CardContent>
                    </Card>
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                        {plan.weekly_plan.map((daily) => (
                            <Card key={daily.day}>
                                <CardHeader>
                                    <CardTitle className="flex justify-between items-center">
                                        <span>{daily.day}</span>
                                        <span className="text-sm font-normal text-gray-600 dark:text-gray-300">{daily.total_calories} kcal</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="font-semibold text-gray-700 dark:text-gray-200">Breakfast: <span className="font-normal">{daily.meals.breakfast.name}</span></div>
                                    <div className="font-semibold text-gray-700 dark:text-gray-200">Lunch: <span className="font-normal">{daily.meals.lunch.name}</span></div>
                                    <div className="font-semibold text-gray-700 dark:text-gray-200">Dinner: <span className="font-normal">{daily.meals.dinner.name}</span></div>
                                    {daily.meals.snacks.length > 0 && <div className="font-semibold text-gray-700 dark:text-gray-200">Snacks: <span className="font-normal">{daily.meals.snacks.map(s => s.name).join(', ')}</span></div>}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default MealPlanner;
