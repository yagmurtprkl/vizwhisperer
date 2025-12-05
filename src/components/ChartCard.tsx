import React from "react";
import type { ChartSuggestion } from "../types";

interface ChartCardProps {
    suggestion: ChartSuggestion;
    onClick?: () => void;
}

export const ChartCard: React.FC<ChartCardProps> = ({ suggestion, onClick }) => {
    const { chartType, title, rationale, watchOut, confidence, task } = suggestion;

    const confidenceLabel =
        confidence >= 0.8 ? "High" : confidence >= 0.5 ? "Medium" : "Low";

    return (
        <button
            type="button"
            onClick={onClick}
            className="w-full text-left bg-slate-900 border border-slate-700/70 rounded-2xl p-4 mb-3 hover:bg-slate-800 transition shadow-md shadow-slate-950/40"
        >
            <div className="flex items-center justify-between mb-2">
                <div>
                    <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                        Type: <span className="font-mono">{chartType}</span> · Task:{" "}
                        <span className="font-mono">{task}</span>
                    </p>
                </div>
                <span className="text-[10px] px-2 py-1 rounded-full bg-slate-800 text-slate-200 border border-slate-600">
                    {confidenceLabel} confidence
                </span>
            </div>

            {rationale && (
                <p className="text-xs text-slate-300 mb-1">
                    <span className="font-semibold text-slate-200">Why this chart: </span>
                    {rationale}
                </p>
            )}

            {watchOut && (
                <p className="text-[11px] text-amber-300 mt-1">
                    ⚠ <span className="font-semibold">Watch out:</span> {watchOut}
                </p>
            )}
        </button>
    );
};
