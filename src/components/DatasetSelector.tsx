import React from "react";
import type { DatasetSchema } from "../types";

interface DatasetSelectorProps {
    datasets: DatasetSchema[];
    onSelect: (dataset: DatasetSchema) => void;
    selectedId?: string;
}

export const DatasetSelector: React.FC<DatasetSelectorProps> = ({
    datasets,
    onSelect,
    selectedId,
}) => {
    return (
        <div className="w-full">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Select a Dataset
            </label>
            <div className="relative">
                <select
                    className="w-full bg-slate-900 border border-slate-700 text-slate-200 text-sm rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500/50 appearance-none cursor-pointer"
                    onChange={(e) => {
                        const ds = datasets.find((d) => d.id === e.target.value);
                        if (ds) onSelect(ds);
                    }}
                    value={selectedId || ""}
                >
                    <option value="" disabled>
                        -- Choose a dataset --
                    </option>
                    {datasets.map((d) => (
                        <option key={d.id} value={d.id}>
                            {d.name}
                        </option>
                    ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                    <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                        />
                    </svg>
                </div>
            </div>
        </div>
    );
};
