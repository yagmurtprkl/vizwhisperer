import type { AnalyzedDataShape, ChartSuggestion } from "../types";

export function suggestCharts(analysis: AnalyzedDataShape): ChartSuggestion[] {
    const { shape, numericColumns, categoricalColumns, datetimeColumns, datasetId } = analysis;
    const suggestions: ChartSuggestion[] = [];

    const createId = (suffix: string) => `${datasetId}-${suffix}-${Math.random().toString(36).substr(2, 4)}`;
    const allVars = [...numericColumns, ...categoricalColumns, ...datetimeColumns].join(", ");

    // Helper to push rule-based suggestions
    const add = (
        type: string,
        title: string,
        task: string,
        rationale: string,
        confidence: number,
        watchOut: string = ""
    ) => {
        suggestions.push({
            id: createId(type),
            chartType: type,
            title,
            description: `A ${type} showing ${task} relationships.`,
            rationale,
            task,
            confidence,
            watchOut,
            variables: allVars, // simplistic approach as requested
            source: "data-shape"
        });
    };

    // Rule Engine
    switch (shape) {
        case "ONE_NUMERIC":
            add("histogram", "Histogram", "distribution", "Shows frequency distribution of a single variable.", 0.95);
            add("boxplot", "Box Plot", "distribution", "Standard summary of distribution statistics.", 0.9);
            add("violin", "Violin Plot", "distribution", "Visualizes density along with summary stats.", 0.85);
            add("density", "Density Plot", "distribution", "Smooth curve estimation of distribution.", 0.8);
            add("area", "Area Chart (Index)", "evolution", "Treats row index as sequential time.", 0.6, "Only valid if data is ordered.");
            add("line", "Line Chart (Index)", "evolution", "Treats row index as sequential.", 0.6, "Assumes sequential row order.");
            add("strip", "Strip Plot", "distribution", "Shows individual data points.", 0.5);
            add("ecdf", "CDF Plot", "distribution", "Cumulative distribution function.", 0.5);
            add("bar", "Bar Chart (Bin)", "ranking", "If binned manually.", 0.4);
            add("pie", "Pie Chart (Bin)", "composition", "Not recommended for continuous data.", 0.2, "Requires binning.");
            break;

        case "TWO_NUMERIC":
            add("scatter", "Scatter Plot", "relationship", "Standard for comparing two numeric variables.", 0.98);
            add("line", "Connected Scatter", "evolution", "Shows trajectory of two variables over order.", 0.7, "Can result in spaghetti if not ordered.");
            add("heatmap", "2D Density", "distribution", "Shows concentration of points.", 0.8);
            add("hexbin", "Hexbin Plot", "distribution", "Better for large datasets than scatter.", 0.8);
            add("bubble", "Bubble Chart", "relationship", "Can use one var as size if needed (mocked).", 0.6);
            add("area", "Area Area", "evolution", "Comparison of volumes.", 0.5);
            add("slope", "Slope Chart", "comparison", "If treating X as binary time.", 0.4);
            add("kde2d", "Contour Plot", "relationship", "Topographic view of density.", 0.6);
            break;

        case "THREE_NUMERIC":
            add("bubble", "Bubble Chart", "relationship", "X, Y and Size representation.", 0.95);
            add("scatter_3d", "3D Scatter", "relationship", "Three axes plot.", 0.7, "Hard to read static 3D.");
            add("heatmap", "Correlation Matrix", "relationship", "Pairwise correlations.", 0.8);
            add("splom", "Scatter Matrix", "relationship", "Grid of pairwise scatters.", 0.85);
            add("parallel_coords", "Parallel Coordinates", "multivariate", "Good for comparing profiles.", 0.75);
            add("radar", "Radar Chart", "comparison", "Multivariate comparison.", 0.6);
            add("face", "Chernoff Faces", "multivariate", "Experimental.", 0.4);
            add("glyph", "Glyphs", "multivariate", "Custom shapes.", 0.5);
            add("ternary", "Ternary Plot", "composition", "If variables sum to 100.", 0.6);
            add("table", "Data Table", "lookup", "Raw values.", 0.5);
            break;

        case "NUMERIC_PLUS_CAT":
            add("barplot", "Bar Chart", "ranking", "Compare values across categories.", 0.95);
            add("lollipop", "Lollipop Chart", "ranking", "Clean alternative to bar.", 0.9);
            add("boxplot", "Grouped Boxplot", "distribution", "Distribution per category.", 0.9);
            add("violin", "Grouped Violin", "distribution", "Density per category.", 0.85);
            add("treemap", "Treemap", "composition", "Part-to-whole comparison.", 0.8);
            add("pie", "Pie Chart", "composition", "Broad summary of proportions.", 0.6, "Hard to compare precise areas.");
            add("doughnut", "Doughnut Chart", "composition", "Variant of pie.", 0.6);
            add("radial", "Radial Bar", "ranking", "Circular bar chart.", 0.5);
            add("polarArea", "Polar Area", "comparison", "Values as radius segments.", 0.5);
            add("waffle", "Waffle Chart", "composition", "Grid based composition.", 0.7);
            break;

        case "TIME_PLUS_NUMERIC":
            add("line", "Line Chart", "evolution", "Standard trend over time.", 0.98);
            add("area", "Area Chart", "evolution", "Shows volume of trend.", 0.9);
            add("streamgraph", "Streamgraph", "evolution", "Organic flow of data.", 0.7);
            add("step", "Step Chart", "evolution", "Discrete changes over time.", 0.8);
            add("bar", "Time Bar", "evolution", "Discrete time buckets.", 0.75);
            add("sparkline", "Sparkline", "evolution", "Compact trend view.", 0.7);
            add("candlestick", "Candlestick", "evolution", "If High/Low data exists.", 0.5);
            add("ohlc", "OHLC Chart", "evolution", "Financial data standard.", 0.5);
            add("calendar", "Calendar Heatmap", "distribution", "Daily activity intensity.", 0.8);
            add("horizon", "Horizon Chart", "evolution", "Compact time series.", 0.6);
            break;

        case "HIERARCHY_PLUS_NUMERIC":
            add("treemap", "Treemap", "composition", "Nested rectangles for hierarchy.", 0.95);
            add("sunburst", "Sunburst", "composition", "Radial hierarchy.", 0.9);
            add("circle_packing", "Circle Packing", "composition", "Nested circles.", 0.85);
            add("dendrogram", "Dendrogram", "relationship", "Tree structure.", 0.8);
            add("icicle", "Icicle Plot", "composition", "Rectangular partition.", 0.8);
            add("marimekko", "Marimekko Chart", "composition", "Variable width bars.", 0.7);
            add("sanki", "Sankey", "flow", "Flow between nodes.", 0.6);
            add("network", "Network Graph", "relationship", "Node-link diagram.", 0.6);
            add("tree", "Tree Diagram", "relationship", "Standard tree.", 0.7);
            add("radial_tree", "Radial Tree", "relationship", "Circular tree.", 0.6);
            break;
    }

    return suggestions;
}
