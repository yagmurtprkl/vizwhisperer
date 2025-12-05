import React from "react";
import type { ChartSuggestion } from "../types";
import { ChartCard } from "./ChartCard"; // Named export as per previous step

interface SuggestionListProps {
    suggestions: ChartSuggestion[];
    onSelect: (suggestion: ChartSuggestion) => void;
}

export const SuggestionList: React.FC<SuggestionListProps> = ({
    suggestions,
    onSelect,
}) => {
    if (suggestions.length === 0) {
        return (
            <div className="h-40 flex flex-col items-center justify-center text-slate-600 border border-dashed border-slate-800 rounded-xl p-4">
                <p className="text-sm">No suggestions yet.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-3">
            {suggestions.map((s) => (
                <ChartCard
                    key={s.id}
                    suggestion={s}
                    onClick={() => onSelect(s)}
                />
            ))}
        </div>
    );
};
