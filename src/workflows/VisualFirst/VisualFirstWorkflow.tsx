import React, { useState } from 'react';
import { FileUploader } from '../../components/FileUploader';
import { ChartSuggestionCard } from '../../components/ChartSuggestionCard';
import { ChartModal } from '../../components/ChartModal';
import { parseDataset } from '../../services/parseDataset';
import { inferChartFromImage } from '../../services/inferChart';
import type { DatasetSchema, ChartSuggestion, DetectedChartIntent } from '../../types';

export const VisualFirstWorkflow: React.FC = () => {
    const [referenceFile, setReferenceFile] = useState<File | null>(null);
    const [inference, setInference] = useState<DetectedChartIntent | null>(null);
    const [suggestions, setSuggestions] = useState<ChartSuggestion[]>([]);

    const [dataset, setDataset] = useState<DatasetSchema | null>(null);
    const [selectedSuggestion, setSelectedSuggestion] = useState<ChartSuggestion | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const generateSuggestions = (intent: DetectedChartIntent, ds: DatasetSchema | null) => {
        // Requirement: Produce 10 alternative charts including specific types
        const requiredTypes = [
            "barplot", "lollipop", "treemap", "scatter", "bubble",
            "violin", "boxplot", "density", "heatmap", "area", "line", "streamgraph"
        ];

        // Filter requiredTypes to meaningful unique set, prioritizing intent
        const seen = new Set<string>();
        const list: ChartSuggestion[] = [];

        // 1. Add the primary inferred type
        const primaryType = intent.type !== 'unknown' ? intent.type : 'barplot';
        list.push({
            id: 'primary-inference',
            chartType: primaryType, // Explicitly using detected type
            title: `Detected: ${primaryType.charAt(0).toUpperCase() + primaryType.slice(1)}`,
            description: intent.notes,
            rationale: "Matches your uploaded image style.",
            confidence: intent.confidence,
            task: intent.task,
            variables: ds ? "Mapped from dataset" : "Visual match",
            source: "visual-intent",
            watchOut: ds ? "" : "Upload data to connect."
        });
        seen.add(primaryType);

        // 2. Add required alternatives
        requiredTypes.forEach((type, idx) => {
            if (!seen.has(type)) {
                // Heuristic confidence decay
                const conf = Math.max(0.1, 0.9 - (idx * 0.05));
                list.push({
                    id: `alt-${type}`,
                    chartType: type,
                    title: type.charAt(0).toUpperCase() + type.slice(1),
                    description: `Alternative option: ${type}`,
                    rationale: "Suggested alternative based on visual analysis.",
                    confidence: conf,
                    task: "visual-similarity",
                    variables: ds ? "Mapped from dataset" : "Visual alternative",
                    source: "visual-intent"
                });
                seen.add(type);
            }
        });

        return list.slice(0, 12); // Return top 10-12
    };

    const handleImageUpload = async (file: File) => {
        setReferenceFile(file);
        setIsAnalyzing(true);
        try {
            const result = await inferChartFromImage(file);
            setInference(result);
            setSuggestions(generateSuggestions(result, dataset));
        } catch (e) {
            console.error(e);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleDatasetUpload = async (file: File) => {
        try {
            const parsed = await parseDataset(file);
            setDataset(parsed);
            // Re-generate suggestions if we already have an inference, to update metadata?
            if (inference) {
                setSuggestions(generateSuggestions(inference, parsed));
            }
        } catch (e) {
            alert("Error parsing dataset");
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <section className="max-w-xl mx-auto text-center">
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400 mb-2">Visual-First Design</h1>
                <p className="text-slate-400 mb-8">Upload a chart image you like, and we'll help you recreate its style with your data.</p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Step 1: Image Upload */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">1. Upload Reference Image</h3>
                    <FileUploader onFileSelect={handleImageUpload} accept=".png,.jpg,.jpeg" label="Upload Image" />

                    {referenceFile && (
                        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center gap-4">
                            <div className="w-16 h-16 bg-slate-800 rounded-lg flex items-center justify-center text-xs text-slate-500 overflow-hidden">
                                {isAnalyzing ? "..." : "IMG"}
                            </div>
                            <div>
                                <p className="text-white font-medium">{referenceFile.name}</p>
                                {inference && (
                                    <p className="text-xs text-slate-500">
                                        Detected: <span className="text-violet-400 font-bold uppercase">{inference.type}</span>
                                        <br />
                                        <span className="text-[10px] opacity-70">{inference.notes}</span>
                                    </p>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Step 2: Dataset Upload */}
                <div className="space-y-4">
                    <h3 className={`text-lg font-semibold text-white ${!inference ? 'opacity-50' : ''}`}>2. Upload Your Data</h3>
                    <FileUploader onFileSelect={handleDatasetUpload} label="Upload Real Data" />
                    {dataset && (
                        <div className="text-emerald-400 text-sm">✓ Loaded {dataset.name} ({dataset.rows.length} rows)</div>
                    )}
                </div>
            </div>

            {suggestions.length > 0 && (
                <div>
                    <h2 className="text-xl font-bold text-white mb-4 pl-1 border-l-4 border-violet-500">
                        {dataset ? "Visual-Data Hybrid Suggestions" : "Visual Styles"}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {suggestions.map(s => (
                            <ChartSuggestionCard
                                key={s.id}
                                suggestion={s}
                                onClick={() => setSelectedSuggestion(s)}
                            />
                        ))}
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
