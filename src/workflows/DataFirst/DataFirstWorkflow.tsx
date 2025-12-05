import React, { useState } from 'react';
import { FileUploader } from '../../components/FileUploader';
import { ChartSuggestionCard } from '../../components/ChartSuggestionCard';
import { ChartModal } from '../../components/ChartModal';
import { parseDataset } from '../../services/parseDataset';
import { analyzeDataset } from '../../services/analyzeDataset';
import { suggestCharts } from '../../services/suggestCharts';
import type { DatasetSchema, AnalyzedDataShape, ChartSuggestion } from '../../types';

export const DataFirstWorkflow: React.FC = () => {
    const [dataset, setDataset] = useState<DatasetSchema | null>(null);
    const [analysis, setAnalysis] = useState<AnalyzedDataShape | null>(null);
    const [suggestions, setSuggestions] = useState<ChartSuggestion[]>([]);
    const [selectedSuggestion, setSelectedSuggestion] = useState<ChartSuggestion | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleFileUpload = async (file: File) => {
        setIsLoading(true);
        try {
            const parsed = await parseDataset(file);
            setDataset(parsed);

            const analyzed = analyzeDataset(parsed);
            setAnalysis(analyzed);

            const charts = suggestCharts(analyzed);
            setSuggestions(charts);
        } catch (error) {
            console.error(error);
            alert("Error parsing file");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <section className="max-w-xl mx-auto">
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-violet-400 mb-2 text-center">Data-First Analysis</h1>
                <p className="text-slate-400 text-center mb-8">Upload your dataset to get intelligent visualization recommendations.</p>

                <FileUploader onFileSelect={handleFileUpload} />
            </section>

            {isLoading && (
                <div className="text-center p-10 text-blue-400 animate-pulse">Analyzing Data Structure...</div>
            )}

            {dataset && analysis && (
                <div className="space-y-8">
                    {/* Analysis Summary */}
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-wrap gap-6 items-center justify-between">
                        <div>
                            <h3 className="font-semibold text-white mb-1">{dataset.name}</h3>
                            <p className="text-xs text-slate-500 uppercase tracking-widest">{dataset.rows.length} Rows • {dataset.columns.length} Columns</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-400">{analysis.numericColumns.length}</div>
                                <div className="text-[10px] text-slate-500 uppercase">Numeric</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-violet-400">{analysis.categoricalColumns.length}</div>
                                <div className="text-[10px] text-slate-500 uppercase">Categorical</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-emerald-400">{analysis.datetimeColumns.length}</div>
                                <div className="text-[10px] text-slate-500 uppercase">Time</div>
                            </div>
                        </div>
                        <div className="bg-slate-800 py-2 px-4 rounded-lg border border-slate-700">
                            <span className="text-xs text-slate-400 mr-2">Detected Shape:</span>
                            <span className="font-mono text-white font-bold">{analysis.shape}</span>
                        </div>
                    </div>

                    {/* Suggestions Grid */}
                    <div>
                        <h2 className="text-xl font-bold text-white mb-4 pl-1 border-l-4 border-blue-500">Recommended Visualizations</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {suggestions.map(s => (
                                <ChartSuggestionCard key={s.id} suggestion={s} onClick={() => setSelectedSuggestion(s)} />
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <ChartModal
                isOpen={!!selectedSuggestion}
                onClose={() => setSelectedSuggestion(null)}
                suggestion={selectedSuggestion}
                dataset={dataset}
            />
        </div>
    );
};
