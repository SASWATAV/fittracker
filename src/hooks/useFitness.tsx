"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Workout, Diet, UserStats } from "@/types";
import { useLocalStorage } from "./useLocalStorage";
import { isSameDay, subDays, parseISO, startOfDay } from "date-fns";

interface FitnessContextType {
    workouts: Workout[];
    diet: Diet[];
    userStats: UserStats;
    addWorkout: (workout: Omit<Workout, "id" | "completed" | "completedAt">) => void;
    toggleWorkout: (id: string) => void;
    deleteWorkout: (id: string) => void;
    addDiet: (diet: Omit<Diet, "id" | "completed" | "completedAt">) => void;
    toggleDiet: (id: string) => void;
    deleteDiet: (id: string) => void;
    refreshStreaks: () => void;
}

const FitnessContext = createContext<FitnessContextType | undefined>(undefined);

export function FitnessProvider({ children }: { children: React.ReactNode }) {
    const [workouts, setWorkouts] = useLocalStorage<Workout[]>("workouts", []);
    const [diet, setDiet] = useLocalStorage<Diet[]>("diet", []);
    const [userStats, setUserStats] = useLocalStorage<UserStats>("userStats", {
        streak: 0,
        longestStreak: 0,
        fitnessScore: 0,
        lastActiveDate: null,
    });

    // Calculate score based on completed items for ANY day
    // Requirement: Workout +10, Diet +5
    // But strictly speaking, score usually resets or accumulates? 
    // User says "Fitness score today", implying a daily score.
    // Wait, the score system says "Show score on dashboard". 
    // Let's assume it's a daily score for the dashboard, but maybe we want a total score too?
    // "Fitness score today" is explicitly requested in Dashboard.
    // I will compute "today's score" dynamically from the list of completed items for today.
    // The 'userStats.fitnessScore' could be a lifetime score or just unused.
    // Let's track lifetime score in userStats, but mostly rely on derived state for daily.

    // Actually, for "Fitness score today", I can just calculate it on the fly.

    // Streak Logic:
    // Increase streak when user completes WORKOUT daily.
    const refreshStreaks = () => {
        const today = new Date();
        const lastActive = userStats.lastActiveDate ? parseISO(userStats.lastActiveDate) : null;

        if (lastActive) {
            const difference = startOfDay(today).getTime() - startOfDay(lastActive).getTime();
            const daysDiff = difference / (1000 * 3600 * 24);

            if (daysDiff > 1) {
                // Missed more than 1 day
                setUserStats(prev => ({ ...prev, streak: 0 }));
            }
        }
    };

    useEffect(() => {
        refreshStreaks();
    }, [workouts]); // Run when workouts change or mount

    const updateStreakOnCompletion = () => {
        const today = startOfDay(new Date());
        const lastActive = userStats.lastActiveDate ? startOfDay(parseISO(userStats.lastActiveDate)) : null;

        let newStreak = userStats.streak;
        let newLastActive = userStats.lastActiveDate;

        // Check if we already have credit for today
        const alreadyActiveToday = lastActive && isSameDay(lastActive, today);

        if (!alreadyActiveToday) {
            // Check if yesterday was active
            const yesterday = subDays(today, 1);
            const wasActiveYesterday = lastActive && isSameDay(lastActive, yesterday);

            if (wasActiveYesterday) {
                newStreak += 1;
            } else if (lastActive === null) {
                newStreak = 1; // First ever
            } else {
                newStreak = 1; // Broken streak, restart
            }
            newLastActive = today.toISOString();
        }

        setUserStats(prev => ({
            ...prev,
            streak: newStreak,
            longestStreak: Math.max(prev.longestStreak, newStreak),
            lastActiveDate: newLastActive
        }));
    };

    const addWorkout = (data: Omit<Workout, "id" | "completed" | "completedAt">) => {
        const newWorkout: Workout = {
            ...data,
            id: crypto.randomUUID(),
            completed: false,
        };
        setWorkouts([...workouts, newWorkout]);
    };

    const toggleWorkout = (id: string) => {
        setWorkouts(prev => prev.map(w => {
            if (w.id === id) {
                const isCompleting = !w.completed;
                // If completing, check streak
                if (isCompleting) {
                    updateStreakOnCompletion();
                }
                return {
                    ...w,
                    completed: isCompleting,
                    completedAt: isCompleting ? new Date().toISOString() : undefined
                };
            }
            return w;
        }));
    };

    const deleteWorkout = (id: string) => {
        setWorkouts(prev => prev.filter(w => w.id !== id));
    };

    const addDiet = (data: Omit<Diet, "id" | "completed" | "completedAt">) => {
        const newDiet: Diet = {
            ...data,
            id: crypto.randomUUID(),
            completed: false,
        };
        setDiet([...diet, newDiet]);
    };

    const toggleDiet = (id: string) => {
        setDiet(prev => prev.map(d => {
            if (d.id === id) {
                const isCompleting = !d.completed;
                return {
                    ...d,
                    completed: isCompleting,
                    completedAt: isCompleting ? new Date().toISOString() : undefined
                };
            }
            return d;
        }));
    };

    const deleteDiet = (id: string) => {
        setDiet(prev => prev.filter(d => d.id !== id));
    };

    return (
        <FitnessContext.Provider value={{
            workouts,
            diet,
            userStats,
            addWorkout,
            toggleWorkout,
            deleteWorkout,
            addDiet,
            toggleDiet,
            deleteDiet,
            refreshStreaks,
        }
        }>
            {children}
        </FitnessContext.Provider>
    );
}

export function useFitness() {
    const context = useContext(FitnessContext);
    if (context === undefined) {
        throw new Error("useFitness must be used within a FitnessProvider");
    }
    return context;
}
