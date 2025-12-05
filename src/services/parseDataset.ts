import type { DatasetSchema, ColumnSchema } from "../types";
import Papa from "papaparse";
import * as XLSX from "xlsx";

export async function parseDataset(file: File): Promise<DatasetSchema> {
    const extension = file.name.split('.').pop()?.toLowerCase();

    return new Promise((resolve, reject) => {
        if (extension === 'csv') {
            Papa.parse(file, {
                header: true,
                dynamicTyping: true,
                skipEmptyLines: true,
                complete: (results) => {
                    if (results.data && results.data.length > 0) {
                        const rows = results.data as Record<string, any>[];
                        const columns = inferColumns(rows);
                        resolve({
                            id: file.name,
                            name: file.name,
                            columns,
                            rows,
                            description: `Imported from ${file.name}`
                        });
                    } else {
                        reject(new Error("Empty CSV"));
                    }
                },
                error: (err) => reject(err)
            });
        } else if (['xlsx', 'xls'].includes(extension || '')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const data = e.target?.result;
                const workbook = XLSX.read(data, { type: 'binary' });
                const firstSheet = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[firstSheet];
                const rows = XLSX.utils.sheet_to_json(worksheet) as Record<string, any>[];

                if (rows.length > 0) {
                    const columns = inferColumns(rows);
                    resolve({
                        id: file.name,
                        name: file.name,
                        columns,
                        rows,
                        description: `Imported from ${file.name}`
                    });
                } else {
                    reject(new Error("Empty Excel sheet"));
                }
            };
            reader.readAsBinaryString(file);
        } else {
            reject(new Error("Unsupported file type"));
        }
    });
}

function inferColumns(rows: Record<string, any>[]): ColumnSchema[] {
    if (rows.length === 0) return [];
    const sample = rows[0];
    const rowCount = rows.length;

    return Object.keys(sample).map(key => {
        const value = sample[key];
        let role: ColumnSchema["role"] = "categorical";

        // 1. ID Check (overrides everything)
        if (/^(id|index|passengerid|key)$/i.test(key)) {
            return { name: key, role: "id" };
        }

        if (typeof value === 'number') {
            role = "numeric";

            // 2. Binary / Low Cardinality Heuristic
            const uniqueValues = new Set(rows.map(r => r[key])).size;
            if (uniqueValues <= 10 && rowCount >= 30) {
                role = "categorical";
            }

        } else if (Date.parse(value) && !isNaN(Date.parse(value)) && typeof value === 'string' && value.length > 6) {
            role = "datetime";
        }

        return { name: key, role };
    });
}
