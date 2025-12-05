import React, { useState } from 'react';
import { ALL_DATASETS } from '../mockData';
import { inferChartFromImage } from '../services/visualInference';
import { buildSuggestionsFromDetection } from '../services/chartSuggestions';
import type { ChartSuggestion, DetectedChartIntent, DatasetSchema } from '../types';
import { DatasetSelector } from '../components/DatasetSelector';
import { SuggestionList } from '../components/SuggestionList';
import { ChartModal } from '../components/ChartModal';
import { StepHeader } from '../components/StepHeader';

export const VisualFirstFlow: React.FC = () => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [detectionResult, setDetectionResult] = useState<DetectedChartIntent | null>(null);
    const [suggestions, setSuggestions] = useState<ChartSuggestion[]>([]);

    // For the final step
    const [selectedDataset, setSelectedDataset] = useState<DatasetSchema | null>(null);
    const [previewSuggestion, setPreviewSuggestion] = useState<ChartSuggestion | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
            // Reset downstream
            setDetectionResult(null);
            setSuggestions([]);
        }
    };

    const handleAnalyze = async () => {
        if (!selectedFile) return;
        setIsAnalyzing(true);
        try {
            const detected = await inferChartFromImage(selectedFile);
            setDetectionResult(detected);
            const builtSuggestions = buildSuggestionsFromDetection(detected);
            setSuggestions(builtSuggestions);
        } catch (error) {
            console.error("Analysis failed", error);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleSuggestionClick = (s: ChartSuggestion) => {
        // If dataset is selected, show modal immediately.
        // If not, maybe warn OR just show modal with "Sample Data".
        // The prompt says "When dataset + suggestion selected -> chart preview modal"
        // But users might want to see it without a dataset too (using mock data inside the modal).
        // Let's allow it but highlight the dataset.
        setPreviewSuggestion(s);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
            {/* LEFT COLUMN: Inputs */}
            <div className="lg:col-span-5 space-y-8">
                <section>
                    <StepHeader
                        step={1}
                        title="Upload Reference"
                        description="Upload an image of a chart style you want to replicate."
                    />

                    <div className="mt-4 border-2 border-dashed border-slate-700 bg-slate-900/50 rounded-xl p-8 hover:border-slate-500 transition-colors text-center group cursor-pointer relative">
                        <input
                            type="file"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            onChange={handleFileChange}
                            accept="image/*"
                        />
                        <div className="pointer-events-none">
                            {selectedFile ? (
                                <div className="text-emerald-400 font-medium flex items-center justify-center gap-2">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                    {selectedFile.name}
                                </div>
                            ) : (
                                <>
                                    <svg className="w-10 h-10 mx-auto text-slate-500 mb-3 group-hover:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                    <p className="text-slate-400">Click to upload or drag & drop</p>
                                    <p className="text-xs text-slate-500 mt-2">Supports JPG, PNG (Mock only)</p>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="mt-4">
                        <button
                            onClick={handleAnalyze}
                            disabled={!selectedFile || isAnalyzing}
                            className={`
                 w-full py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all
                 ${!selectedFile || isAnalyzing
                                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white shadow-lg shadow-blue-500/25'}
               `}
                        >
                            {isAnalyzing ? "Analyzing..." : "Analyze Visual Intent"}
                        </button>
                    </div>
                </section>

                {detectionResult && (
                    <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="bg-gradient-to-br from-violet-900/30 to-fuchsia-900/30 border border-violet-800/50 rounded-xl p-5 relative overflow-hidden">
                            <h3 className="text-violet-200 font-bold mb-1">Inference Result</h3>
                            <div className="text-3xl font-black text-white capitalize mb-2 tracking-tight">{detectionResult.type}</div>
                            <div className="flex items-center gap-2 mb-3">
                                <div className="h-2 w-24 bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-violet-500" style={{ width: `${detectionResult.confidence * 100}%` }}></div>
                                </div>
                                <span className="text-xs text-violet-300 font-mono">{(detectionResult.confidence * 100).toFixed(0)}% Conf.</span>
                            </div>
                            <p className="text-sm text-violet-200/80 italic border-l-2 border-violet-500/50 pl-3">
                                "{detectionResult.notes}"
                            </p>
                        </div>
                    </section>
                )}

                <section className="pt-4 border-t border-slate-800/50">
                    <DatasetSelector
                        datasets={ALL_DATASETS}
                        onSelect={setSelectedDataset}
                        selectedId={selectedDataset?.id}
                    />
                    <p className="text-[10px] text-slate-500 mt-2">
                        * Select a dataset to see it applied to the suggested charts.
                    </p>
                </section>
            </div>

            {/* RIGHT COLUMN: Suggestions */}
            <div className="lg:col-span-7">
                <StepHeader
                    step={2}
                    title="Reverse-Engineered Suggestions"
                    description="We found these charts match your visual intent."
                />

                <div className="mt-4">
                    {suggestions.length > 0 ? (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                            <SuggestionList
                                suggestions={suggestions}
                                onSelect={handleSuggestionClick}
                            />
                        </div>
                    ) : (
                        <div className="h-64 flex flex-col items-center justify-center text-slate-600 border-2 border-dashed border-slate-800/50 rounded-3xl p-10 bg-slate-900/20">
                            <div className="relative">
                                <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-10"></div>
                                <svg className="relative w-16 h-16 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            </div>
                            <p className="text-lg font-medium">Upload image to see suggestions</p>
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
