
import React from 'react';
import { NAV_ITEMS, NavItem } from '../constants';
import { Dumbbell } from './ui/Icon';

interface HeaderProps {
  activeTab: NavItem;
  setActiveTab: (tab: NavItem) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  return (
    <header className="bg-white/70 dark:bg-dark-card/70 backdrop-blur-lg shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Dumbbell className="h-8 w-8 text-primary" />
            <span className="ml-3 text-2xl font-bold text-gray-800 dark:text-white">FitForge AI</span>
          </div>
          <nav className="hidden md:flex space-x-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                  activeTab === item.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                <item.icon className="w-5 h-5 mr-2" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
      {/* Mobile Nav */}
      <nav className="md:hidden flex justify-around p-2 bg-white dark:bg-dark-card border-t border-gray-200 dark:border-gray-700">
         {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center w-full py-1 text-xs font-medium rounded-md transition-colors duration-200 ${
                  activeTab === item.id
                    ? 'text-primary'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                <item.icon className="w-6 h-6 mb-1" />
                {item.label}
              </button>
            ))}
      </nav>
    </header>
  );
};

export default Header;
