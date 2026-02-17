"use client";

import { useState } from "react";
import { useFitness } from "@/hooks/useFitness";
import { DietCard } from "@/components/features/DietCard";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import { isSameDay, isAfter, startOfDay, parseISO } from "date-fns";
import { Diet } from "@/types";

export default function DietPage() {
    const { diet, addDiet, toggleDiet, deleteDiet } = useFitness();

    const [food, setFood] = useState("");
    const [mealType, setMealType] = useState<Diet['mealType']>("Breakfast");
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!food.trim()) return;

        addDiet({
            food,
            mealType,
            date,
        });
        setFood("");
        // setDate(new Date().toISOString().split('T')[0]);
    };

    const today = startOfDay(new Date());

    const todaysDiet = diet.filter(d => isSameDay(parseISO(d.date), today));

    const upcomingDiet = diet.filter(d =>
        isAfter(parseISO(d.date), today)
    ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Diet</h1>
                    <p className="text-slate-500">Track your meals and nutrition goals.</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg border shadow-sm">
                <h2 className="text-lg font-semibold mb-4">Add Meal</h2>
                <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="w-full md:w-1/3 space-y-2">
                        <label className="text-sm font-medium">Food Name</label>
                        <Input
                            placeholder="e.g. Oatmeal & Eggs"
                            value={food}
                            onChange={(e) => setFood(e.target.value)}
                            required
                        />
                    </div>
                    <div className="w-full md:w-1/4 space-y-2">
                        <label className="text-sm font-medium">Meal Type</label>
                        <select
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            value={mealType}
                            onChange={(e) => setMealType(e.target.value as Diet['mealType'])}
                        >
                            <option value="Breakfast">Breakfast</option>
                            <option value="Lunch">Lunch</option>
                            <option value="Dinner">Dinner</option>
                            <option value="Snack">Snack</option>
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
                {todaysDiet.length > 0 && (
                    <section>
                        <h3 className="text-xl font-semibold mb-4 text-slate-800">Today&apos;s Meals</h3>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {todaysDiet.map(item => (
                                <DietCard
                                    key={item.id}
                                    diet={item}
                                    onToggle={toggleDiet}
                                    onDelete={deleteDiet}
                                />
                            ))}
                        </div>
                    </section>
                )}

                {upcomingDiet.length > 0 && (
                    <section>
                        <h3 className="text-xl font-semibold mb-4 text-slate-800">Upcoming List</h3>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {upcomingDiet.map(item => (
                                <DietCard
                                    key={item.id}
                                    diet={item}
                                    onToggle={toggleDiet}
                                    onDelete={deleteDiet}
                                />
                            ))}
                        </div>
                    </section>
                )}

                {todaysDiet.length === 0 && upcomingDiet.length === 0 && (
                    <div className="text-center py-12 bg-slate-50 rounded-lg dashed border-2 border-slate-200">
                        <p className="text-slate-500">No meals found. Start by adding one above!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
