import type { DatasetSchema } from "../types";
import { salesData } from "./salesData";
import { weatherData } from "./weatherData";
import { populationData } from "./populationData";

export const ALL_DATASETS: DatasetSchema[] = [
    salesData,
    weatherData,
    populationData
];

// export individual datasets as well for convenience
export * from "./salesData";
export * from "./weatherData";
export * from "./populationData";
