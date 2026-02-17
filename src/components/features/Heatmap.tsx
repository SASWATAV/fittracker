"use client";

import { useFitness } from "@/hooks/useFitness";
import { subDays, format, isSameDay } from "date-fns";
import { cn } from "@/lib/utils";

export function Heatmap() {
    const { workouts } = useFitness();
    const today = new Date();
    const daysToShow = 30; // Last 30 days

    // Generate array of last 30 days
    const days = Array.from({ length: daysToShow }, (_, i) => {
        const date = subDays(today, daysToShow - 1 - i);
        return date;
    });

    const getIntensity = (date: Date) => {
        // Count workouts on this date
        const count = workouts.filter(w =>
            isSameDay(parseDate(w.date), date) && w.completed
        ).length;

        if (count === 0) return "bg-slate-100";
        if (count === 1) return "bg-green-200";
        if (count === 2) return "bg-green-400";
        return "bg-green-600";
    };

    const parseDate = (dateString: string) => {
        // Handle YYYY-MM-DD
        const [y, m, d] = dateString.split('-').map(Number);
        return new Date(y, m - 1, d);
    };

    return (
        <div className="w-full">
            <h3 className="text-lg font-semibold mb-4">Activity Heatmap (Last 30 Days)</h3>
            <div className="flex flex-wrap gap-2">
                {days.map((day, i) => (
                    <div
                        key={i}
                        className={cn(
                            "w-8 h-8 rounded-sm",
                            getIntensity(day)
                        )}
                        title={`${format(day, 'MMM d')}: ${workouts.filter(w => isSameDay(parseDate(w.date), day) && w.completed).length} workouts`}
                    />
                ))}
            </div>
        </div>
    );
}
