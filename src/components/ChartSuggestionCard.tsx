import React from 'react';
import type { ChartSuggestion } from '../types';

interface ChartSuggestionCardProps {
    suggestion: ChartSuggestion;
    onClick: () => void;
}

export const ChartSuggestionCard: React.FC<ChartSuggestionCardProps> = ({ suggestion, onClick }) => {
    return (
        <div
            onClick={onClick}
            className="p-5 bg-slate-800 border border-slate-700 rounded-xl hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all cursor-pointer group"
        >
            <div className="flex justify-between items-start mb-3">
                <div className="px-2 py-1 bg-slate-900 rounded text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-blue-400 transition-colors">
                    {suggestion.chartType}
                </div>
                <div className="flex items-center gap-1">
                    <span className="text-xs text-slate-500">Conf.</span>
                    <span className={`text-xs font-mono font-bold ${suggestion.confidence > 0.8 ? 'text-emerald-400' :
                            suggestion.confidence > 0.5 ? 'text-yellow-400' : 'text-slate-400'
                        }`}>
                        {(suggestion.confidence * 100).toFixed(0)}%
                    </span>
                </div>
            </div>

            <h3 className="text-lg font-bold text-slate-100 mb-1 leading-tight group-hover:text-white">{suggestion.title}</h3>
            <p className="text-sm text-slate-400 line-clamp-2">{suggestion.rationale}</p>

            {suggestion.watchOut && (
                <div className="mt-3 text-xs text-amber-500/80 bg-amber-900/10 p-2 rounded border border-amber-900/30">
                    ⚠️ {suggestion.watchOut}
                </div>
            )}
        </div>
    );
};
