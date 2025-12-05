// src/services/chartSuggestions.ts
import type { ChartSuggestion, DetectedChartIntent } from "../types";

export function buildSuggestionsFromDetection(
    detected: DetectedChartIntent
): ChartSuggestion[] {
    const suggestions: ChartSuggestion[] = [];

    if (detected.type === "unknown") return [];

    // Main suggestion
    suggestions.push({
        id: `detected-${detected.type}-main`,
        chartType: detected.type,
        title: `Inferred Visual: ${detected.type}`,
        description: `Based on the image analysis, this looks like a ${detected.type}.`,
        rationale:
            detected.notes || `Visual features match ${detected.type} patterns.`,
        task: detected.task,
        confidence: detected.confidence,
        source: "visual-intent",
    });

    // Alternatives
    detected.recommendedAlternatives.forEach((altType) => {
        suggestions.push({
            id: `detected-${detected.type}-alt-${altType}`,
            chartType: altType,
            title: `Alternative: ${altType}`,
            description: `Consider ${altType} as a semantically related option.`,
            rationale: `Structurally similar to ${detected.type} but may offer different insights.`,
            task: detected.task, // same task domain
            confidence: detected.confidence * 0.7,
            source: "visual-intent",
        });
    });

    return suggestions;
}
