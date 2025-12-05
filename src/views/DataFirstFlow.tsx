import React, { useState } from 'react';
import { ALL_DATASETS } from '../mockData';
import { analyzeDataset } from '../services/dataAnalyzer';
import { suggestChartsFromDataShape } from '../services/chartClassifier';
import type { AnalyzedDataShape, ChartSuggestion, DatasetSchema } from '../types';
import { DatasetSelector } from '../components/DatasetSelector';
import { SuggestionList } from '../components/SuggestionList';
import { ChartModal } from '../components/ChartModal';
import { StepHeader } from '../components/StepHeader';

export const DataFirstFlow: React.FC = () => {
    const [selectedDataset, setSelectedDataset] = useState<DatasetSchema | null>(null);
    const [analysis, setAnalysis] = useState<AnalyzedDataShape | null>(null);
    const [suggestions, setSuggestions] = useState<ChartSuggestion[]>([]);
    const [previewSuggestion, setPreviewSuggestion] = useState<ChartSuggestion | null>(null);

    const handleDatasetSelect = (ds: DatasetSchema) => {
        setSelectedDataset(ds);
        const result = analyzeDataset(ds);
        setAnalysis(result);
        const charts = suggestChartsFromDataShape(result);
        setSuggestions(charts);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
            {/* LEFT COLUMN: Inputs */}
            <div className="lg:col-span-5 space-y-8">
                <section>
                    <StepHeader
                        step={1}
                        title="Choose a Dataset"
                        description="Select a sample dataset to analyze its structure."
                    />
                    <div className="mt-4">
                        <DatasetSelector
                            datasets={ALL_DATASETS}
                            onSelect={handleDatasetSelect}
                            selectedId={selectedDataset?.id}
                        />
                    </div>

                    {selectedDataset && (
                        <div className="mt-6 p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 animate-in fade-in slide-in-from-top-2">
                            <h4 className="text-sm font-semibold text-slate-300 mb-3">Columns Schema</h4>
                            <div className="flex flex-wrap gap-2">
                                {selectedDataset.columns.map(c => (
                                    <span key={c.name} className={`
                    text-xs px-2 py-1 rounded border 
                    ${c.role === 'numeric' ? 'bg-emerald-900/30 border-emerald-800 text-emerald-300' :
                                            c.role === 'categorical' ? 'bg-violet-900/30 border-violet-800 text-violet-300' :
                                                c.role === 'datetime' ? 'bg-orange-900/30 border-orange-800 text-orange-300' :
                                                    'bg-slate-800 border-slate-700 text-slate-400'}
                  `}>
                                        {c.name} <span className="opacity-50">({c.role})</span>
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </section>

                {analysis && (
                    <section className="animate-in fade-in slide-in-from-top-4 duration-500 delay-100">
                        <StepHeader
                            step={2}
                            title="Analysis Result"
                            description="We detected the data structure to recommend the best visualization."
                        />
                        <div className="bg-gradient-to-r from-blue-900/20 to-indigo-900/20 border border-blue-800/50 rounded-xl p-5 mt-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-blue-100">Detected Shape: <span className="font-mono text-blue-300">{analysis.shape}</span></h3>
                                    <p className="text-sm text-blue-200/70">
                                        {analysis.numericColumns.length} numeric · {analysis.categoricalColumns.length} categorical · {analysis.datetimeColumns.length} time
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                )}
            </div>

            {/* RIGHT COLUMN: Suggestions */}
            <div className="lg:col-span-7">
                <StepHeader
                    step={3}
                    title="Recommended Charts"
                    description="Click on a card to preview the visualization."
                />

                <div className="mt-4">
                    {suggestions.length > 0 ? (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                            <SuggestionList
                                suggestions={suggestions}
                                onSelect={setPreviewSuggestion}
                            />
                        </div>
                    ) : (
                        <div className="h-64 flex flex-col items-center justify-center text-slate-600 border-2 border-dashed border-slate-800/50 rounded-3xl p-10 bg-slate-900/20">
                            <svg className="w-16 h-16 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>
                            <p className="text-lg font-medium">Select a dataset to start</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Modal */}
            <ChartModal
                open={!!previewSuggestion}
                onClose={() => setPreviewSuggestion(null)}
                suggestion={previewSuggestion}
            />
        </div>
    );
};
