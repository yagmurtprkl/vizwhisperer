import type { AnalyzedDataShape, ChartSuggestion } from "../types";
import { suggestCharts } from "./suggestCharts";

// Consolidating classifier logic. This file was previously used for "Data Shape" -> "Suggestion" mapping.
// We now delegate to the robust suggestCharts service.

export function suggestChartsFromDataShape(analyzed: AnalyzedDataShape): ChartSuggestion[] {
    return suggestCharts(analyzed);
}
