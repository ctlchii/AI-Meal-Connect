import { createContext, useContext, useState, ReactNode } from 'react';

export interface MealItem {
  id?: string;
  name: string;
  emoji: string;
  time: string;
  calories: string;
  servings?: string;
  difficulty?: string;
}

export interface MealPlan {
  id: string;
  date: string;
  dayName: string;
  breakfast: MealItem | null;
  lunch: MealItem | null;
  dinner: MealItem | null;
}

interface MealPlanContextType {
  weekPlan: MealPlan[];
  addMealToPlan: (meal: MealItem, mealType?: 'breakfast' | 'lunch' | 'dinner') => void;
  updateMeal: (dayId: string, mealType: 'breakfast' | 'lunch' | 'dinner', meal: MealItem | null) => void;
  autoScheduleMeal: (meal: MealItem) => { success: boolean; dayName: string; mealType: string };
}

const MealPlanContext = createContext<MealPlanContextType | undefined>(undefined);

export function MealPlanProvider({ children }: { children: ReactNode }) {
  const [weekPlan, setWeekPlan] = useState<MealPlan[]>([
    {
      id: '1',
      date: '25/10',
      dayName: 'Thứ 6',
      breakfast: { name: 'Phở gà', emoji: '🍜', time: '7:30', calories: '350 kcal' },
      lunch: { name: 'Cơm gà xào rau', emoji: '🍗', time: '12:00', calories: '520 kcal' },
      dinner: { name: 'Salad cá hồi', emoji: '🥗', time: '18:30', calories: '420 kcal' },
    },
    {
      id: '2',
      date: '26/10',
      dayName: 'Thứ 7',
      breakfast: { name: 'Bánh mì trứng', emoji: '🥖', time: '8:00', calories: '380 kcal' },
      lunch: { name: 'Bún bò', emoji: '🍲', time: '12:30', calories: '480 kcal' },
      dinner: { name: 'Canh chua cá', emoji: '🐟', time: '19:00', calories: '390 kcal' },
    },
    {
      id: '3',
      date: '27/10',
      dayName: 'Chủ nhật',
      breakfast: null,
      lunch: null,
      dinner: null,
    },
    {
      id: '4',
      date: '28/10',
      dayName: 'Thứ 2',
      breakfast: null,
      lunch: null,
      dinner: null,
    },
    {
      id: '5',
      date: '29/10',
      dayName: 'Thứ 3',
      breakfast: null,
      lunch: null,
      dinner: null,
    },
    {
      id: '6',
      date: '30/10',
      dayName: 'Thứ 4',
      breakfast: null,
      lunch: null,
      dinner: null,
    },
    {
      id: '7',
      date: '31/10',
      dayName: 'Thứ 5',
      breakfast: null,
      lunch: null,
      dinner: null,
    },
  ]);

  // AI Logic: Determine meal type based on dish characteristics
  const determineMealType = (meal: MealItem): 'breakfast' | 'lunch' | 'dinner' => {
    const name = meal.name.toLowerCase();
    const calories = parseInt(meal.calories);

    // Breakfast patterns
    const breakfastKeywords = ['phở', 'bánh mì', 'cháo', 'xôi', 'trứng', 'sữa', 'yến mạch', 'sandwich'];
    if (breakfastKeywords.some(keyword => name.includes(keyword))) {
      return 'breakfast';
    }

    // Light meals (salad, soup) -> dinner
    const dinnerKeywords = ['salad', 'canh', 'súp', 'gỏi'];
    if (dinnerKeywords.some(keyword => name.includes(keyword)) || calories < 400) {
      return 'dinner';
    }

    // Heavy meals (rice, noodles with high calories) -> lunch
    const lunchKeywords = ['cơm', 'bún', 'mì', 'hủ tiếu', 'miến'];
    if (lunchKeywords.some(keyword => name.includes(keyword)) || calories >= 400) {
      return 'lunch';
    }

    // Default to lunch
    return 'lunch';
  };

  // Get default time for meal type
  const getDefaultTime = (mealType: 'breakfast' | 'lunch' | 'dinner'): string => {
    switch (mealType) {
      case 'breakfast':
        return '7:30';
      case 'lunch':
        return '12:00';
      case 'dinner':
        return '18:30';
    }
  };

  // Auto-schedule meal to next available slot
  const autoScheduleMeal = (meal: MealItem): { success: boolean; dayName: string; mealType: string } => {
    const mealType = determineMealType(meal);
    
    // Find first empty slot for this meal type
    for (const day of weekPlan) {
      if (!day[mealType]) {
        setWeekPlan(prev => prev.map(d => 
          d.id === day.id 
            ? { 
                ...d, 
                [mealType]: {
                  ...meal,
                  time: meal.time || getDefaultTime(mealType)
                }
              }
            : d
        ));
        
        const mealTypeNames = {
          breakfast: 'Sáng',
          lunch: 'Trưa',
          dinner: 'Tối'
        };
        
        return { 
          success: true, 
          dayName: day.dayName, 
          mealType: mealTypeNames[mealType] 
        };
      }
    }

    return { success: false, dayName: '', mealType: '' };
  };

  const addMealToPlan = (meal: MealItem, mealType?: 'breakfast' | 'lunch' | 'dinner') => {
    if (mealType) {
      // Manual selection - find first empty slot
      for (const day of weekPlan) {
        if (!day[mealType]) {
          setWeekPlan(prev => prev.map(d => 
            d.id === day.id 
              ? { 
                  ...d, 
                  [mealType]: {
                    ...meal,
                    time: meal.time || getDefaultTime(mealType)
                  }
                }
              : d
          ));
          return;
        }
      }
    } else {
      // Auto schedule
      autoScheduleMeal(meal);
    }
  };

  const updateMeal = (dayId: string, mealType: 'breakfast' | 'lunch' | 'dinner', meal: MealItem | null) => {
    setWeekPlan(prev => prev.map(day => 
      day.id === dayId 
        ? { ...day, [mealType]: meal }
        : day
    ));
  };

  return (
    <MealPlanContext.Provider value={{ weekPlan, addMealToPlan, updateMeal, autoScheduleMeal }}>
      {children}
    </MealPlanContext.Provider>
  );
}

export function useMealPlan() {
  const context = useContext(MealPlanContext);
  if (context === undefined) {
    throw new Error('useMealPlan must be used within a MealPlanProvider');
  }
  return context;
}
