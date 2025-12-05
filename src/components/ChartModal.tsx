import React, { useEffect } from 'react';
import { DynamicChart } from './charts/DynamicChart';
import type { ChartSuggestion, DatasetSchema } from '../types';

interface ChartModalProps {
    isOpen: boolean;
    onClose: () => void;
    suggestion: ChartSuggestion | null;
    dataset: DatasetSchema | null;
}

export const ChartModal: React.FC<ChartModalProps> = ({ isOpen, onClose, suggestion, dataset }) => {
    // Prevent scrolling when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    if (!isOpen || !suggestion) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative w-full max-w-5xl rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-6 md:p-8 animate-in fade-in zoom-in-95 duration-200">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                >
                    ✕
                </button>

                <div className="flex flex-col gap-6">
                    {/* Header */}
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-wider rounded border border-blue-500/20">
                                {suggestion.chartType}
                            </span>
                            <span className="text-slate-500 text-xs uppercase tracking-widest">• {suggestion.task}</span>
                        </div>
                        <h2 className="text-2xl font-bold text-white">{suggestion.title}</h2>
                        <p className="text-slate-400 mt-1">{suggestion.rationale}</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Chart Area */}
                        <div className="lg:col-span-2 bg-slate-950/50 rounded-xl p-4 border border-slate-800 min-h-[400px]">
                            {dataset ? (
                                <DynamicChart chartType={suggestion.chartType} dataset={dataset} />
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-4">
                                    <div className="text-5xl opacity-20">📊</div>
                                    <p className="text-sm">Upload a dataset to see this chart live.</p>
                                    <p className="text-xs opacity-50 max-w-[200px] text-center">
                                        This {suggestion.chartType} is recommended based on the visual pattern detected.
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Sidebar Info */}
                        <div className="space-y-6">
                            <div className="bg-slate-800/30 p-4 rounded-lg border border-slate-700/50">
                                <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Analysis</h4>
                                <p className="text-sm text-slate-300 leading-relaxed">
                                    {suggestion.description || "This visualization is optimal for the detected data structure."}
                                </p>
                            </div>

                            <div className="bg-slate-800/30 p-4 rounded-lg border border-slate-700/50">
                                <h4 className="text-xs font-bold uppercase text-slate-500 mb-3">Specs</h4>
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between border-b border-slate-700/50 pb-2">
                                        <span className="text-slate-400">Confidence</span>
                                        <span className={`font-mono font-bold ${suggestion.confidence > 0.8 ? 'text-emerald-400' : 'text-yellow-400'
                                            }`}>
                                            {(suggestion.confidence * 100).toFixed(0)}%
                                        </span>
                                    </div>
                                    <div className="pt-1">
                                        <div className="text-slate-400 text-xs mb-1">Variables Used</div>
                                        <div className="text-white font-mono text-xs break-words bg-slate-950 p-2 rounded border border-slate-800">
                                            {suggestion.variables}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {suggestion.watchOut && (
                                <div className="text-xs text-amber-500/90 bg-amber-900/10 p-3 rounded border border-amber-900/30 flex gap-2 items-start">
                                    <span>⚠️</span>
                                    <span>{suggestion.watchOut}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
