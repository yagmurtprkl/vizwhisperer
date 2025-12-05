import type { DatasetSchema } from "../types";

export const weatherData: DatasetSchema = {
    id: "weather-ds",
    name: "City Weather Log",
    description: "Daily temperature and humidity records for major cities.",
    columns: [
        { name: "date", role: "datetime", exampleValues: ["2024-01-01", "2024-01-02"] },
        { name: "temperature", role: "numeric", exampleValues: [22, 18, 25] },
        { name: "humidity", role: "numeric", exampleValues: [45, 60, 55] },
        { name: "city", role: "categorical", exampleValues: ["London", "New York", "Tokyo"] }
    ]
};
