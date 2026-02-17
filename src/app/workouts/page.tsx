"use client";

import { useState } from "react";
import { useFitness } from "@/hooks/useFitness";
import { WorkoutCard } from "@/components/features/WorkoutCard";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import { isSameDay, isAfter, isBefore, startOfDay, parseISO } from "date-fns";

export default function WorkoutsPage() {
    const { workouts, addWorkout, toggleWorkout, deleteWorkout } = useFitness();

    const [name, setName] = useState("");
    const [category, setCategory] = useState("Strength");
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        addWorkout({
            name,
            category,
            date,
        });
        setName("");
        // Keep date as today or selected? Usually convenient to keep same or reset. Resetting to today.
        // setDate(new Date().toISOString().split('T')[0]);
    };

    const today = startOfDay(new Date());

    const todaysWorkouts = workouts.filter(w => isSameDay(parseISO(w.date), today));

    const upcomingWorkouts = workouts.filter(w =>
        isAfter(parseISO(w.date), today)
    ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const missedWorkouts = workouts.filter(w =>
        isBefore(parseISO(w.date), today) && !w.completed
    ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Workouts</h1>
                    <p className="text-slate-500">Plan and track your training sessions.</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg border shadow-sm">
                <h2 className="text-lg font-semibold mb-4">Add New Workout</h2>
                <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="w-full md:w-1/3 space-y-2">
                        <label className="text-sm font-medium">Workout Name</label>
                        <Input
                            placeholder="e.g. Chest Press"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="w-full md:w-1/4 space-y-2">
                        <label className="text-sm font-medium">Category</label>
                        <select
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option value="Strength">Strength</option>
                            <option value="Cardio">Cardio</option>
                            <option value="Flexibility">Flexibility</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="w-full md:w-1/4 space-y-2">
                        <label className="text-sm font-medium">Date</label>
                        <Input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </div>
                    <Button type="submit" className="w-full md:w-auto">
                        <Plus className="w-4 h-4 mr-2" />
                        Add
                    </Button>
                </form>
            </div>

            <div className="space-y-6">
                {todaysWorkouts.length > 0 && (
                    <section>
                        <h3 className="text-xl font-semibold mb-4 text-slate-800">Today&apos;s Plan</h3>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {todaysWorkouts.map(workout => (
                                <WorkoutCard
                                    key={workout.id}
                                    workout={workout}
                                    onToggle={toggleWorkout}
                                    onDelete={deleteWorkout}
                                />
                            ))}
                        </div>
                    </section>
                )}

                {missedWorkouts.length > 0 && (
                    <section>
                        <h3 className="text-xl font-semibold mb-4 text-red-600">Missed Workouts</h3>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {missedWorkouts.map(workout => (
                                <WorkoutCard
                                    key={workout.id}
                                    workout={workout}
                                    onToggle={toggleWorkout}
                                    onDelete={deleteWorkout}
                                />
                            ))}
                        </div>
                    </section>
                )}

                {upcomingWorkouts.length > 0 && (
                    <section>
                        <h3 className="text-xl font-semibold mb-4 text-slate-800">Upcoming</h3>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {upcomingWorkouts.map(workout => (
                                <WorkoutCard
                                    key={workout.id}
                                    workout={workout}
                                    onToggle={toggleWorkout}
                                    onDelete={deleteWorkout}
                                />
                            ))}
                        </div>
                    </section>
                )}

                {todaysWorkouts.length === 0 && upcomingWorkouts.length === 0 && missedWorkouts.length === 0 && (
                    <div className="text-center py-12 bg-slate-50 rounded-lg dashed border-2 border-slate-200">
                        <p className="text-slate-500">No workouts found. Start by adding one above!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
