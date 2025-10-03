
import React, { useState } from 'react';
import { NavItem, NAV_ITEMS } from './constants';
import Header from './components/Header';
import WorkoutPlanner from './components/WorkoutPlanner';
import MealPlanner from './components/MealPlanner';
import ExerciseExplorer from './components/ExerciseExplorer';
import FitnessChat from './components/FitnessChat';
import { Dumbbell } from './components/ui/Icon';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavItem>(NavItem.Workout);

  const renderContent = () => {
    switch (activeTab) {
      case NavItem.Workout:
        return <WorkoutPlanner />;
      case NavItem.Meals:
        return <MealPlanner />;
      case NavItem.Exercises:
        return <ExerciseExplorer />;
      case NavItem.Chat:
        return <FitnessChat />;
      default:
        return <WorkoutPlanner />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-dark-bg text-light-text dark:text-dark-text font-sans antialiased">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {renderContent()}
      </main>
      <footer className="text-center p-4 text-gray-500 dark:text-gray-400 text-sm">
        <div className="flex items-center justify-center gap-2">
          <Dumbbell className="w-5 h-5" />
          <p>Powered by FitForge AI & Gemini</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
