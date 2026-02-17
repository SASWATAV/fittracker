"use client";

import { useFitness } from "@/hooks/useFitness";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Heatmap } from "@/components/features/Heatmap";
import { Dumbbell, Utensils, Flame, Trophy, Activity } from "lucide-react";
import { isSameDay } from "date-fns";

export default function DashboardPage() {
    const { workouts, diet, userStats } = useFitness();

    const today = new Date();

    const completedWorkoutsToday = workouts.filter(
        (w) => isSameDay(new Date(w.date), today) && w.completed
    ).length;

    const completedDietToday = diet.filter(
        (d) => isSameDay(new Date(d.date), today) && d.completed
    ).length;

    const todayScore = (completedWorkoutsToday * 10) + (completedDietToday * 5);

    const stats = [
        {
            title: "Workouts Today",
            value: completedWorkoutsToday,
            icon: Dumbbell,
            color: "text-blue-500",
        },
        {
            title: "Diet Goals",
            value: completedDietToday,
            icon: Utensils,
            color: "text-green-500",
        },
        {
            title: "Current Streak",
            value: userStats.streak,
            unit: "days",
            icon: Flame,
            color: "text-orange-500",
        },
        {
            title: "Longest Streak",
            value: userStats.longestStreak,
            unit: "days",
            icon: Trophy,
            color: "text-yellow-500",
        },
        {
            title: "Daily Score",
            value: todayScore,
            unit: "pts",
            icon: Activity,
            color: "text-purple-500",
        },
    ];

    const getRecommendation = () => {
        const hour = new Date().getHours();
        if (hour < 10) return "Good morning! Start your day with a healthy breakfast and hydration.";
        if (hour < 14) return "Keep the momentum going! Don't forget your midday workout or walk.";
        if (hour < 18) return "Afternoon slump? A quick stretch or snack can boost your energy.";
        return "Wind down for the day. Review your progress and plan for tomorrow.";
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
                <p className="text-slate-500">Welcome back! Here&apos;s your fitness overview.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className={`h-4 w-4 ${stat.color}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stat.value} <span className="text-xs text-muted-foreground font-normal">{stat.unit}</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Activity Heatmap</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Heatmap />
                    </CardContent>
                </Card>

                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Smart Recommendations</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                            <p className="text-slate-700 italic">&quot;{getRecommendation()}&quot;</p>
                        </div>
                        <div className="mt-4 space-y-2">
                            <h4 className="font-semibold text-sm">Quick Tips:</h4>
                            <ul className="text-sm text-slate-500 list-disc list-inside space-y-1">
                                <li>Drink at least 8 glasses of water.</li>
                                <li>Aim for 7-8 hours of sleep.</li>
                                <li>Consistency is key to progress.</li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
