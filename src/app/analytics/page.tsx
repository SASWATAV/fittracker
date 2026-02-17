"use client";

import { useFitness } from "@/hooks/useFitness";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { subDays, format, isSameDay, startOfDay } from "date-fns";
import { Activity, Target, Trophy, TrendingUp } from "lucide-react";

export default function AnalyticsPage() {
    const { workouts, diet } = useFitness();
    const today = startOfDay(new Date());

    // Weekly Data for Chart
    const last7Days = Array.from({ length: 7 }, (_, i) => {
        const d = subDays(today, 6 - i);
        return d;
    });

    const chartData = last7Days.map(day => {
        const dayWorkouts = workouts.filter(w => isSameDay(new Date(w.date), day) && w.completed).length;
        const dayDiet = diet.filter(d => isSameDay(new Date(d.date), day) && d.completed).length;
        return {
            name: format(day, 'EEE'),
            Workouts: dayWorkouts,
            Diet: dayDiet,
        };
    });

    // Calculate Insights
    const totalWorkouts = workouts.length;
    const completedWorkouts = workouts.filter(w => w.completed).length;
    const workoutCompletionRate = totalWorkouts > 0 ? Math.round((completedWorkouts / totalWorkouts) * 100) : 0;

    const totalDiet = diet.length;
    const completedDiet = diet.filter(d => d.completed).length;
    const dietCompletionRate = totalDiet > 0 ? Math.round((completedDiet / totalDiet) * 100) : 0;

    // Most Trained Category
    const categories = workouts.filter(w => w.completed).map(w => w.category);
    const categoryCounts = categories.reduce((acc, curr) => {
        acc[curr] = (acc[curr] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const mostTrained = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

    const stats = [
        {
            title: "Workout Completion",
            value: `${workoutCompletionRate}%`,
            icon: Activity,
            desc: "of planned workouts"
        },
        {
            title: "Diet Adherence",
            value: `${dietCompletionRate}%`,
            icon: Target,
            desc: "of planned meals"
        },
        {
            title: "Top Category",
            value: mostTrained,
            icon: Trophy,
            desc: "favorite workout type"
        },
        {
            title: "Total Completed",
            value: completedWorkouts + completedDiet,
            icon: TrendingUp,
            desc: "activities tracked"
        }
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Analytics</h1>
                <p className="text-slate-500">Deep dive into your fitness trends.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className="h-4 w-4 text-slate-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground">
                                {stat.desc}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card className="col-span-4">
                <CardHeader>
                    <CardTitle>Weekly Activity</CardTitle>
                </CardHeader>
                <CardContent className="pl-2">
                    <div className="h-[350px] w-full">
                        {/* <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis
                                    dataKey="name"
                                    stroke="#888888"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis
                                    stroke="#888888"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(value) => `${value}`}
                                />
                                <Tooltip
                                    cursor={{ fill: 'transparent' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Legend />
                                <Bar dataKey="Workouts" fill="#22c55e" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="Diet" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer> */}
                        <div className="flex items-center justify-center h-full text-slate-400">Chart Placeholder</div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
