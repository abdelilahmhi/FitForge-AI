
import React, { useState } from 'react';
import type { ExerciseDetails } from '../types';
import { getExerciseDetails } from '../services/geminiService';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Spinner } from './ui/Spinner';
import { Search, CheckCircle, Target } from './ui/Icon';

const popularExercises = ["Bench Press", "Squat", "Deadlift", "Overhead Press", "Pull-up", "Bicep Curl"];

const ExerciseExplorer: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [details, setDetails] = useState<ExerciseDetails | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSearch = async (term: string) => {
        if (!term) return;
        setIsLoading(true);
        setError(null);
        setDetails(null);
        try {
            const result = await getExerciseDetails(term);
            setDetails(result);
        } catch (err) {
            setError('Could not fetch details for this exercise. Please try another.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleSearch(searchTerm);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Explore Exercises</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="flex gap-4">
                        <Input
                            label="Exercise Name"
                            hideLabel={true}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="e.g., Barbell Squat"
                            className="flex-grow"
                        />
                        <Button type="submit" disabled={isLoading}>
                            <Search className="mr-2" />
                            Search
                        </Button>
                    </form>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <span className="text-sm font-semibold mr-2 mt-1">Popular:</span>
                        {popularExercises.map(ex => (
                            <button key={ex} onClick={() => { setSearchTerm(ex); handleSearch(ex); }} className="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-primary hover:text-white transition-colors">
                                {ex}
                            </button>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {error && <p className="text-red-500 text-center">{error}</p>}
            
            {isLoading && (
              <div className="flex justify-center items-center flex-col text-center">
                  <Spinner size="lg" />
                  <p className="mt-2 text-lg font-semibold text-gray-700 dark:text-gray-300">Loading exercise details...</p>
              </div>
            )}

            {details && (
                <Card>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-1">
                            <img src={`https://picsum.photos/seed/${details.name}/400/400`} alt={details.name} className="rounded-l-lg object-cover w-full h-full"/>
                        </div>
                        <div className="md:col-span-2 p-6">
                            <h2 className="text-3xl font-bold text-primary mb-2">{details.name}</h2>
                            <p className="text-gray-600 dark:text-gray-300 mb-6">{details.description}</p>
                            
                            <div className="mb-6">
                                <h3 className="text-xl font-semibold flex items-center mb-3"><Target className="mr-2 text-secondary"/> Target Muscles</h3>
                                <div className="flex flex-wrap gap-2">
                                    {details.target_muscles.map(muscle => (
                                        <span key={muscle} className="px-3 py-1 text-sm bg-secondary/20 text-secondary dark:bg-secondary/30 dark:text-blue-300 rounded-full">{muscle}</span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold flex items-center mb-3"><CheckCircle className="mr-2 text-green-600"/> Instructions</h3>
                                <ul className="space-y-3">
                                    {details.instructions.map((step, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className="flex-shrink-0 w-6 h-6 bg-primary text-white text-sm font-bold rounded-full flex items-center justify-center mr-3">{index + 1}</span>
                                            <span className="text-gray-700 dark:text-gray-300">{step}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </Card>
            )}
        </div>
    );
};

export default ExerciseExplorer;
