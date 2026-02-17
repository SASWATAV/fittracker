"use client";

import { Workout } from "@/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Check, Trash2, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface WorkoutCardProps {
    workout: Workout;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export function WorkoutCard({ workout, onToggle, onDelete }: WorkoutCardProps) {
    return (
        <Card className={cn("transition-all hover:shadow-md", workout.completed && "bg-slate-50 border-green-200")}>
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <CardTitle className={cn("text-lg", workout.completed && "text-slate-500 line-through")}>
                        {workout.name}
                    </CardTitle>
                    <div className={cn(
                        "px-2 py-1 rounded-full text-xs font-medium",
                        workout.category === "Strength" && "bg-blue-100 text-blue-700",
                        workout.category === "Cardio" && "bg-red-100 text-red-700",
                        workout.category === "Flexibility" && "bg-purple-100 text-purple-700",
                        workout.category === "Other" && "bg-slate-100 text-slate-700",
                    )}>
                        {workout.category}
                    </div>
                </div>
            </CardHeader>
            <CardContent className="pb-2">
                <div className="flex items-center text-sm text-slate-500 space-x-4">
                    <div className="flex items-center">
                        <CalendarIcon className="w-4 h-4 mr-1" />
                        {format(new Date(workout.date), "MMM d, yyyy")}
                    </div>
                    {workout.completed && (
                        <div className="flex items-center text-green-600">
                            <Check className="w-4 h-4 mr-1" />
                            Completed
                        </div>
                    )}
                </div>
            </CardContent>
            <CardFooter className="flex justify-end space-x-2 pt-2">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(workout.id)}
                    className="text-slate-400 hover:text-red-500"
                >
                    <Trash2 className="w-4 h-4" />
                </Button>
                <Button
                    variant={workout.completed ? "outline" : "default"}
                    size="sm"
                    onClick={() => onToggle(workout.id)}
                    className={cn(workout.completed && "text-green-600 border-green-200 hover:bg-green-50 hover:text-green-700")}
                >
                    {workout.completed ? "Undo" : "Complete"}
                </Button>
            </CardFooter>
        </Card>
    );
}
