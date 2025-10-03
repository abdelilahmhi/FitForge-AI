
import { Calendar, Utensils, Dumbbell, MessageSquare } from './components/ui/Icon';
import type { FC } from 'react';

export enum NavItem {
  Workout = 'Workout Planner',
  Meals = 'Meal Suggester',
  Exercises = 'Exercise Explorer',
  Chat = 'Fitness Chat',
}

interface NavItemConfig {
  id: NavItem;
  label: string;
  icon: FC<{ className?: string }>;
}

export const NAV_ITEMS: NavItemConfig[] = [
  { id: NavItem.Workout, label: 'Workout', icon: Calendar },
  { id: NavItem.Meals, label: 'Meals', icon: Utensils },
  { id: NavItem.Exercises, label: 'Exercises', icon: Dumbbell },
  { id: NavItem.Chat, label: 'Chat', icon: MessageSquare },
];
