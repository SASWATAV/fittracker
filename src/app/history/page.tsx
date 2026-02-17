"use client";

import { useFitness } from "@/hooks/useFitness";
import { format, parseISO, compareDesc } from "date-fns";
import { Dumbbell, Utensils, Check } from "lucide-react";

export default function HistoryPage() {
    const { workouts, diet } = useFitness();

    // Combine and group by date
    const allActivities = [
        ...workouts.filter(w => w.completed).map(w => ({ ...w, type: 'workout' as const, dateObj: parseISO(w.date) })),
        ...diet.filter(d => d.completed).map(d => ({ ...d, type: 'diet' as const, dateObj: parseISO(d.date) }))
    ];

    // Get unique dates
    const dates = Array.from(new Set(allActivities.map(a => a.date))).sort((a, b) =>
        compareDesc(parseISO(a), parseISO(b))
    );

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">History</h1>
                <p className="text-slate-500">A permanent record of your journey.</p>
            </div>

            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                {dates.length > 0 ? (
                    dates.map(date => {
                        const activities = allActivities.filter(a => a.date === date);
                        const workoutsForDate = activities.filter(a => a.type === "workout");
                        const dietForDate = activities.filter(a => a.type === "diet");

                        return (
                            <div key={date} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-200 group-[.is-active]:bg-green-500 text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 translate-x-1/2 z-10">
                                    <Check className="w-5 h-5" />
                                </div>

                                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
                                    <div className="mb-2">
                                        <time className="font-bold text-slate-900">{format(parseISO(date), "MMMM d, yyyy")}</time>
                                    </div>

                                    <div className="space-y-3">
                                        {workoutsForDate.length > 0 && (
                                            <div>
                                                <h4 className="text-xs font-semibold text-blue-500 uppercase tracking-wider mb-1">Workouts</h4>
                                                <ul className="space-y-1">
                                                    {workoutsForDate.map((w: any) => ( // using any cast for simplicity in mapping mixed types if needed, but here filtered
                                                        <li key={w.id} className="text-sm text-slate-700 flex items-center">
                                                            <Dumbbell className="w-3 h-3 mr-2" />
                                                            {w.name} <span className="text-slate-400 text-xs ml-1">({format(parseISO(w.completedAt || new Date().toISOString()), "h:mm a")})</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {dietForDate.length > 0 && (
                                            <div>
                                                <h4 className="text-xs font-semibold text-orange-500 uppercase tracking-wider mb-1">Diet</h4>
                                                <ul className="space-y-1">
                                                    {dietForDate.map((d: any) => (
                                                        <li key={d.id} className="text-sm text-slate-700 flex items-center">
                                                            <Utensils className="w-3 h-3 mr-2" />
                                                            {d.food} <span className="text-slate-400 text-xs ml-1">({format(parseISO(d.completedAt || new Date().toISOString()), "h:mm a")})</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="text-center py-12 bg-slate-50 rounded-lg dashed border-2 border-slate-200 ml-10 md:ml-0">
                        <p className="text-slate-500">No history found. Complete some workouts to see them here!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
