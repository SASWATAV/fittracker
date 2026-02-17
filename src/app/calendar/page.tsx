"use client";

import { useState } from "react";
import { useFitness } from "@/hooks/useFitness";
import { Card, CardContent } from "@/components/ui/Card";
import Calendar from "react-calendar";
import { isSameDay, format, parseISO } from "date-fns";
import { Dumbbell, Utensils, Check } from "lucide-react";

// Types for React-Calendar
type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

export default function CalendarPage() {
    const { workouts, diet } = useFitness();
    const [date, setDate] = useState<Date>(new Date());

    const onChange = (nextValue: Value) => {
        if (nextValue instanceof Date) {
            setDate(nextValue);
        }
    };

    const selectedDateWorkouts = workouts.filter(w =>
        isSameDay(parseISO(w.date), date)
    );

    const selectedDateDiet = diet.filter(d =>
        isSameDay(parseISO(d.date), date)
    );

    // Function to show content on tile
    const tileContent = ({ date, view }: { date: Date; view: string }) => {
        if (view === 'month') {
            const dayWorkouts = workouts.filter(w => isSameDay(parseISO(w.date), date));
            const dayDiet = diet.filter(d => isSameDay(parseISO(d.date), date));

            const hasWorkout = dayWorkouts.length > 0;
            const hasDiet = dayDiet.length > 0;
            const allCompleted = (hasWorkout || hasDiet) &&
                dayWorkouts.every(w => w.completed) &&
                dayDiet.every(d => d.completed);

            return (
                <div className="flex justify-center items-center gap-1 mt-1 h-2">
                    {hasWorkout && <div className={`w-1.5 h-1.5 rounded-full ${dayWorkouts.every(w => w.completed) ? 'bg-green-500' : 'bg-blue-400'}`} />}
                    {hasDiet && <div className={`w-1.5 h-1.5 rounded-full ${dayDiet.every(d => d.completed) ? 'bg-green-500' : 'bg-orange-400'}`} />}
                </div>
            );
        }
        return null;
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Calendar</h1>
                <p className="text-slate-500">View your activity history.</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <Card>
                        <CardContent className="p-6">
                            <Calendar
                                onChange={onChange}
                                value={date}
                                tileContent={tileContent}
                                className="w-full border-none"
                            />
                        </CardContent>
                    </Card>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-4">
                        Details for {format(date, "MMMM d, yyyy")}
                    </h2>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-sm font-medium text-slate-500 mb-2 uppercase tracking-wide">Workouts</h3>
                            {selectedDateWorkouts.length > 0 ? (
                                <div className="space-y-2">
                                    {selectedDateWorkouts.map(w => (
                                        <div key={w.id} className="flex items-center justify-between p-3 bg-white border rounded-lg shadow-sm">
                                            <div className="flex items-center">
                                                <Dumbbell className="w-4 h-4 mr-2 text-blue-500" />
                                                <span className={w.completed ? "line-through text-slate-400" : "text-slate-700"}>
                                                    {w.name}
                                                </span>
                                            </div>
                                            {w.completed && <Check className="w-4 h-4 text-green-500" />}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-slate-400 italic">No workouts recorded.</p>
                            )}
                        </div>

                        <div>
                            <h3 className="text-sm font-medium text-slate-500 mb-2 uppercase tracking-wide">Diet</h3>
                            {selectedDateDiet.length > 0 ? (
                                <div className="space-y-2">
                                    {selectedDateDiet.map(d => (
                                        <div key={d.id} className="flex items-center justify-between p-3 bg-white border rounded-lg shadow-sm">
                                            <div className="flex items-center">
                                                <Utensils className="w-4 h-4 mr-2 text-orange-500" />
                                                <span className={d.completed ? "line-through text-slate-400" : "text-slate-700"}>
                                                    {d.food}
                                                </span>
                                            </div>
                                            {d.completed && <Check className="w-4 h-4 text-green-500" />}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-slate-400 italic">No meals recorded.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
