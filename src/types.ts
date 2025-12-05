export interface ColumnSchema {
    name: string;
    role: "numeric" | "categorical" | "datetime" | "id";
}

export interface DatasetSchema {
    id: string;
    columns: ColumnSchema[];
    rows: Record<string, any>[];
    description: string;
    name: string;
}

export interface AnalyzedDataShape {
    datasetId: string;
    shape:
    "ONE_NUMERIC" |
    "TWO_NUMERIC" |
    "THREE_NUMERIC" |
    "NUMERIC_PLUS_CAT" |
    "TIME_PLUS_NUMERIC" |
    "HIERARCHY_PLUS_NUMERIC";
    numericColumns: string[];
    categoricalColumns: string[];
    datetimeColumns: string[];
}

export type ChartTask =
    | "distribution"
    | "relationship"
    | "ranking"
    | "evolution"
    | "composition"
    | "multivariate"
    | "visual-similarity";

export type ChartType =
    | "histogram" | "density" | "boxplot" | "violin"
    | "scatter" | "heatmap" | "connected_scatter" | "hexbin"
    | "barplot" | "lollipop" | "treemap"
    | "line" | "area" | "streamgraph" | "step"
    | "bubble" | "pie" | "doughnut" | "radar" | "polarArea"
    | "unknown";

export interface ChartSuggestion {
    id: string;
    chartType: string;
    title: string;
    description?: string;
    rationale: string;
    watchOut?: string;
    confidence: number;
    task: string;
    variables: string;
    source: "data-shape" | "visual-intent";
}

export interface DetectedChartIntent {
    type: ChartType | string;
    task: ChartTask | string;
    confidence: number;
    notes?: string;
    recommendedAlternatives: string[];
}
