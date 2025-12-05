// src/services/dataAnalyzer.ts
import type { AnalyzedDataShape, DataShape, DatasetSchema } from "../types";

export function analyzeDataset(schema: DatasetSchema): AnalyzedDataShape {
    const numericColumns = schema.columns
        .filter((c) => c.role === "numeric")
        .map((c) => c.name);
    const categoricalColumns = schema.columns
        .filter((c) => c.role === "categorical")
        .map((c) => c.name);
    const datetimeColumns = schema.columns
        .filter((c) => c.role === "datetime")
        .map((c) => c.name);

    let shape: DataShape = "ONE_NUMERIC"; // default fallback

    const nNum = numericColumns.length;
    const nCat = categoricalColumns.length;
    const nTime = datetimeColumns.length;

    if (nTime > 0 && nNum > 0) {
        shape = "TIME_PLUS_NUMERIC";
    } else if (nNum >= 3) {
        shape = "THREE_NUMERIC";
    } else if (nNum === 2) {
        shape = "TWO_NUMERIC";
    } else if (nNum >= 1 && nCat >= 1) {
        shape = "NUMERIC_PLUS_CAT";
        // mock hierarchy check
        if (
            categoricalColumns.includes("subgroup") ||
            (schema.description || "").toLowerCase().includes("hierarchy")
        ) {
            shape = "HIERARCHY_PLUS_NUMERIC";
        }
    } else if (nNum === 1) {
        shape = "ONE_NUMERIC";
    }

    return {
        datasetId: schema.id,
        shape,
        numericColumns,
        categoricalColumns,
        datetimeColumns,
    };
}
