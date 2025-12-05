import type { DatasetSchema } from "../types";

export const populationData: DatasetSchema = {
    id: "pop-ds",
    name: "World Population Stats",
    description: "Population distribution by country and region.",
    columns: [
        { name: "country", role: "categorical", exampleValues: ["USA", "China", "India"] },
        { name: "population", role: "numeric", exampleValues: [330000000, 1400000000] },
        { name: "region", role: "categorical", exampleValues: ["North America", "Asia", "Europe"] },
        { name: "gdp", role: "numeric", exampleValues: [21000, 14000] }
    ]
};
