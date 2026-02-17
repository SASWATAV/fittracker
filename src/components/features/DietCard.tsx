"use client";

import { Diet } from "@/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Check, Trash2, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface DietCardProps {
    diet: Diet;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export function DietCard({ diet, onToggle, onDelete }: DietCardProps) {
    return (
        <Card className={cn("transition-all hover:shadow-md", diet.completed && "bg-slate-50 border-green-200")}>
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <CardTitle className={cn("text-lg", diet.completed && "text-slate-500 line-through")}>
                        {diet.food}
                    </CardTitle>
                    <div className={cn(
                        "px-2 py-1 rounded-full text-xs font-medium",
                        diet.mealType === "Breakfast" && "bg-orange-100 text-orange-700",
                        diet.mealType === "Lunch" && "bg-blue-100 text-blue-700",
                        diet.mealType === "Dinner" && "bg-indigo-100 text-indigo-700",
                        diet.mealType === "Snack" && "bg-pink-100 text-pink-700",
                    )}>
                        {diet.mealType}
                    </div>
                </div>
            </CardHeader>
            <CardContent className="pb-2">
                <div className="flex items-center text-sm text-slate-500 space-x-4">
                    <div className="flex items-center">
                        <CalendarIcon className="w-4 h-4 mr-1" />
                        {format(new Date(diet.date), "MMM d, yyyy")}
                    </div>
                    {diet.completed && (
                        <div className="flex items-center text-green-600">
                            <Check className="w-4 h-4 mr-1" />
                            Eaten
                        </div>
                    )}
                </div>
            </CardContent>
            <CardFooter className="flex justify-end space-x-2 pt-2">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(diet.id)}
                    className="text-slate-400 hover:text-red-500"
                >
                    <Trash2 className="w-4 h-4" />
                </Button>
                <Button
                    variant={diet.completed ? "outline" : "default"}
                    size="sm"
                    onClick={() => onToggle(diet.id)}
                    className={cn(diet.completed && "text-green-600 border-green-200 hover:bg-green-50 hover:text-green-700")}
                >
                    {diet.completed ? "Undo" : "Complete"}
                </Button>
            </CardFooter>
        </Card>
    );
}
