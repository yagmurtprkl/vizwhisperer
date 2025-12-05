import type { DatasetSchema, AnalyzedDataShape } from "../types";

export function analyzeDataset(dataset: DatasetSchema): AnalyzedDataShape {
    const { id, columns } = dataset;

    // Strict column typing mapping based on the new types
    // The Input DatasetSchema from parseDataset should ideally match this, but let's re-verify roles here if needed.

    const numericColumns = columns.filter(c => c.role === 'numeric').map(c => c.name);
    const categoricalColumns = columns.filter(c => c.role === 'categorical').map(c => c.name);
    const datetimeColumns = columns.filter(c => c.role === 'datetime').map(c => c.name);

    let shape: AnalyzedDataShape["shape"] = "ONE_NUMERIC";

    const numCount = numericColumns.length;
    const catCount = categoricalColumns.length;
    const timeCount = datetimeColumns.length;

    // Deterministic shape detection logic
    if (timeCount > 0 && numCount > 0) {
        shape = "TIME_PLUS_NUMERIC";
    } else if (numCount >= 3) {
        shape = "THREE_NUMERIC";
    } else if (catCount > 0 && numCount > 0) {
        // PREFER NUMERIC_PLUS_CAT if we have categorical data available
        // Only use TWO_NUMERIC if we truly lack categories or strictly enforce it elsewhere
        // But per requirements, we want to favor category-based views (bars/violins) if categories exist.

        // Heuristic for hierarchy: if >1 categorical col exists, maybe hierarchy
        if (catCount >= 2) {
            shape = "HIERARCHY_PLUS_NUMERIC";
        } else {
            shape = "NUMERIC_PLUS_CAT";
        }
    } else if (numCount === 2) {
        shape = "TWO_NUMERIC";
    } else {
        shape = "ONE_NUMERIC";
    }

    return {
        datasetId: id,
        shape,
        numericColumns,
        categoricalColumns,
        datetimeColumns
    };
}
