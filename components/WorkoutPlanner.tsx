
import React, { useState } from 'react';
import type { WorkoutPlan } from '../types';
import { generateWorkoutPlan } from '../services/geminiService';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { Select } from './ui/Select';
import { Input } from './ui/Input';
import { Spinner } from './ui/Spinner';
import { Dumbbell, Zap } from './ui/Icon';

const WorkoutPlanner: React.FC = () => {
  const [goal, setGoal] = useState('Build Muscle');
  const [level, setLevel] = useState('Intermediate');
  const [days, setDays] = useState('4');
  const [equipment, setEquipment] = useState('Full Gym Access');
  const [plan, setPlan] = useState<WorkoutPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setPlan(null);
    try {
      const result = await generateWorkoutPlan(goal, level, days, equipment);
      setPlan(result);
    } catch (err) {
      setError('Failed to generate workout plan. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Create Your Personalized Workout Plan</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <Select label="Fitness Goal" value={goal} onChange={(e) => setGoal(e.target.value)}>
              <option>Build Muscle</option>
              <option>Lose Fat</option>
              <option>Improve Endurance</option>
              <option>Increase Strength</option>
            </Select>
            <Select label="Experience Level" value={level} onChange={(e) => setLevel(e.target.value)}>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </Select>
            <Select label="Days per Week" value={days} onChange={(e) => setDays(e.target.value)}>
              <option>3</option>
              <option>4</option>
              <option>5</option>
            </Select>
            <Input
              label="Available Equipment"
              value={equipment}
              onChange={(e) => setEquipment(e.target.value)}
              placeholder="e.g., Dumbbells, Treadmill"
            />
            <Button type="submit" disabled={isLoading} className="w-full lg:w-auto">
              {isLoading ? <><Spinner className="mr-2" /> Generating...</> : <><Zap className="mr-2" /> Generate Plan</>}
            </Button>
          </form>
        </CardContent>
      </Card>
      
      {error && <p className="text-red-500 text-center">{error}</p>}

      {isLoading && (
        <div className="flex justify-center items-center flex-col text-center">
            <Spinner size="lg" />
            <p className="mt-2 text-lg font-semibold text-gray-700 dark:text-gray-300">Forging your plan...</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">This might take a moment.</p>
        </div>
       )}

      {plan && (
        <div className="space-y-6">
            <Card className="bg-gradient-to-r from-primary to-secondary text-white">
                <CardHeader>
                    <CardTitle className="text-2xl">{plan.title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>{plan.description}</p>
                </CardContent>
            </Card>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {plan.schedule.sort((a,b) => a.day - b.day).map((dailyWorkout) => (
              <Card key={dailyWorkout.day}>
                <CardHeader>
                  <CardTitle className="flex justify-between items-center">
                    <span>Day {dailyWorkout.day}: {dailyWorkout.focus}</span>
                    {dailyWorkout.focus.toLowerCase() === 'rest' && <span className="text-sm font-normal bg-green-200 text-green-800 px-2 py-1 rounded-full">Rest Day</span>}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {dailyWorkout.exercises.length > 0 ? (
                    <ul className="space-y-4">
                      {dailyWorkout.exercises.map((ex, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <Dumbbell className="w-5 h-5 mt-1 text-primary flex-shrink-0"/>
                          <div>
                            <p className="font-semibold">{ex.name}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {ex.sets} sets x {ex.reps} reps, {ex.rest} rest
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : <p className="text-gray-600 dark:text-gray-400">Enjoy your well-deserved rest!</p>}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkoutPlanner;
