// src/ChartRegistry.tsx
import React from "react";
import type { ChartType, ChartDefinition } from "./types";
import {
    HistogramChart,
    DensityChart,
    BoxplotChart,
    ViolinChart,
    ScatterChart,
    HeatmapChart,
    ConnectedScatterChart,
    BarplotChart,
    LollipopChart,
    TreemapChart,
    LineChart,
    AreaChart,
    StreamgraphChart,
    BubbleChart,
} from "./components/charts/MockCharts";
import type { ChartComponentProps } from "./components/charts/MockCharts";

export const CHART_DEFINITIONS: Record<ChartType, ChartDefinition> = {
    histogram: {
        id: "histogram",
        name: "Histogram",
        description:
            "Visualizes the distribution of a single numeric variable using bars.",
        dataRequirement: ["ONE_NUMERIC"],
        defaultTask: "distribution",
        commonMistake:
            "Using too few or too many bins can distort the insights.",
    },
    density: {
        id: "density",
        name: "Density Plot",
        description:
            "Shows the distribution of a numeric variable as a continuous curve.",
        dataRequirement: ["ONE_NUMERIC"],
        defaultTask: "distribution",
        commonMistake:
            "Oversmoothing (bandwidth too high) can hide important peaks.",
    },
    boxplot: {
        id: "boxplot",
        name: "Boxplot",
        description:
            "Summarizes distribution with median and quartiles, highlighting outliers.",
        dataRequirement: ["ONE_NUMERIC"],
        defaultTask: "distribution",
        commonMistake:
            "Hides underlying distribution shape, especially if multimodal.",
    },
    violin: {
        id: "violin",
        name: "Violin Plot",
        description:
            "Combines boxplot and density to show distribution shape and summary stats.",
        dataRequirement: ["ONE_NUMERIC"],
        defaultTask: "distribution",
        commonMistake: "Ineffective for very small datasets.",
    },
    scatter: {
        id: "scatter",
        name: "Scatter Plot",
        description: "Displays relationship between two numeric variables.",
        dataRequirement: ["TWO_NUMERIC", "THREE_NUMERIC"],
        defaultTask: "relationship",
        commonMistake: "Overplotting makes dense areas unreadable.",
    },
    heatmap: {
        id: "heatmap",
        name: "Heatmap",
        description: "Uses color to represent value magnitude in a 2D matrix.",
        dataRequirement: ["TWO_NUMERIC", "THREE_NUMERIC"],
        defaultTask: "relationship",
        commonMistake:
            "Using non-perceptually uniform color scales (like rainbow).",
    },
    connected_scatter: {
        id: "connected_scatter",
        name: "Connected Scatter",
        description:
            "Scatter plot points connected by line segments, often for evolution.",
        dataRequirement: ["TWO_NUMERIC"],
        defaultTask: "evolution",
        commonMistake: "Can look like a spaghetti mess if not ordered correctly.",
    },
    barplot: {
        id: "barplot",
        name: "Barplot",
        description: "Compares numeric values across categories.",
        dataRequirement: ["NUMERIC_PLUS_CAT"],
        defaultTask: "ranking",
        commonMistake: "Not starting the Y-axis at zero truncates differences.",
    },
    lollipop: {
        id: "lollipop",
        name: "Lollipop Chart",
        description:
            "Similar to barplot but with lines and dots, less visual clutter.",
        dataRequirement: ["NUMERIC_PLUS_CAT"],
        defaultTask: "ranking",
        commonMistake:
            "Harder to read exact values compared to bars.",
    },
    treemap: {
        id: "treemap",
        name: "Treemap",
        description: "Visualizes hierarchical data using nested rectangles.",
        dataRequirement: ["HIERARCHY_PLUS_NUMERIC", "NUMERIC_PLUS_CAT"],
        defaultTask: "composition",
        commonMistake: "Difficult to compare areas accurately.",
    },
    line: {
        id: "line",
        name: "Line Chart",
        description: "Standard for showing trends over time.",
        dataRequirement: ["TIME_PLUS_NUMERIC"],
        defaultTask: "evolution",
        commonMistake:
            "Using too many lines makes it unreadable ('spaghetti plot').",
    },
    area: {
        id: "area",
        name: "Area Chart",
        description:
            "Line chart with filled area, emphasizing volume.",
        dataRequirement: ["TIME_PLUS_NUMERIC"],
        defaultTask: "evolution",
        commonMistake:
            "Occlusion when multiple series overlap without transparency.",
    },
    streamgraph: {
        id: "streamgraph",
        name: "Streamgraph",
        description:
            "Organic type of stacked area chart displacing around a central axis.",
        dataRequirement: ["TIME_PLUS_NUMERIC"],
        defaultTask: "evolution",
        commonMistake:
            "Very hard to read exact values; better for general trends.",
    },
    bubble: {
        id: "bubble",
        name: "Bubble Chart",
        description:
            "Scatter plot where point size represents a third variable.",
        dataRequirement: ["THREE_NUMERIC", "TWO_NUMERIC"],
        defaultTask: "multivariate",
        commonMistake:
            "Scaling size by radius instead of area exaggerates differences.",
    },
    unknown: {
        id: "unknown",
        name: "Unknown",
        description: "Chart type not recognized.",
        dataRequirement: [],
        defaultTask: "distribution",
    },
};

export function getChartDefinition(type: ChartType): ChartDefinition {
    return CHART_DEFINITIONS[type] ?? CHART_DEFINITIONS.unknown;
}

export const chartComponentRegistry: Record<
    ChartType,
    React.FC<ChartComponentProps>
> = {
    histogram: HistogramChart,
    density: DensityChart,
    boxplot: BoxplotChart,
    violin: ViolinChart,
    scatter: ScatterChart,
    heatmap: HeatmapChart,
    connected_scatter: ConnectedScatterChart,
    barplot: BarplotChart,
    lollipop: LollipopChart,
    treemap: TreemapChart,
    line: LineChart,
    area: AreaChart,
    streamgraph: StreamgraphChart,
    bubble: BubbleChart,
    unknown: (props: ChartComponentProps) => (
        <div className="p-4 text-center text-slate-500">?</div>
    ),
};
