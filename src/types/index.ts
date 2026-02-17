export interface Workout {
    id: string;
    name: string;
    category: string;
    date: string; // ISO date string YYYY-MM-DD
    completed: boolean;
    completedAt?: string; // ISO timestamp
}

export interface Diet {
    id: string;
    food: string;
    mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
    date: string; // ISO date string YYYY-MM-DD
    completed: boolean;
    completedAt?: string; // ISO timestamp
}

export interface UserStats {
    streak: number;
    longestStreak: number;
    fitnessScore: number;
    lastActiveDate: string | null;
}
