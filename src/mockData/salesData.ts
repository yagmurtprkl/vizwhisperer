import type { DatasetSchema } from "../types";

export const salesData: DatasetSchema = {
    id: "sales-ds",
    name: "Quarterly Sales 2024",
    description: "Revenue and units sold across different product categories over the last year.",
    columns: [
        { name: "category", role: "categorical", exampleValues: ["Electronics", "Home", "Clothing"] },
        { name: "revenue", role: "numeric", exampleValues: [12000, 45000, 32000] },
        { name: "units_sold", role: "numeric", exampleValues: [120, 450, 320] },
        { name: "quarter", role: "categorical", exampleValues: ["Q1", "Q2", "Q3", "Q4"] }
    ]
};
