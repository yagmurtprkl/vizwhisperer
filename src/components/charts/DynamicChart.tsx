import React, { useMemo } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    RadialLinearScale,
    BubbleController,
    ScatterController,
} from 'chart.js';
import { Chart } from 'react-chartjs-2';
import type { DatasetSchema } from '../../types';

// Register ChartJS components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    RadialLinearScale,
    BubbleController,
    ScatterController,
    Title,
    Tooltip,
    Legend
);

interface DynamicChartProps {
    chartType: string;
    dataset: DatasetSchema;
}

export const DynamicChart: React.FC<DynamicChartProps> = ({ chartType, dataset }) => {
    const chartData = useMemo(() => {
        const { columns, rows } = dataset;
        if (!columns || !rows || rows.length === 0) return null;

        const numCols = columns.filter(c => c.role === 'numeric').map(c => c.name);
        // Exclude ID from being a primary categorical axis if possible, but fallback if needed
        const catCols = columns.filter(c => c.role === 'categorical' || c.role === 'id').map(c => c.name);

        // Default: use first categorical for X, first numeric for Y
        let labelCol = catCols.length > 0 ? catCols[0] : "Index";

        const valueCol = numCols[0];
        const secondaryValueCol = numCols[1];
        const bubbleSizeCol = numCols[2];

        // LOGIC:
        // If chart is Bar/Line/Area/Violin -> X=Category, Y=Numeric
        // If chart is Scatter/Bubble -> X=Numeric1, Y=Numeric2

        const isScatterType = ['scatter', 'heatmap', 'bubble', 'connected_scatter', 'hexbin'].includes(chartType);

        const datasets: any[] = [];
        let renderLabels: string[] = [];

        if (isScatterType) {
            // Check if we actually have 2 numerics for a true scatter
            if (numCols.length >= 2) {
                datasets.push({
                    label: `${valueCol} vs ${secondaryValueCol}`,
                    data: rows.map(r => ({
                        x: r[valueCol],
                        y: r[secondaryValueCol],
                        r: bubbleSizeCol ? (r[bubbleSizeCol] / 10) : 5
                    })),
                    backgroundColor: 'rgba(99, 102, 241, 0.6)',
                    borderColor: 'rgba(99, 102, 241, 1)',
                });
            } else {
                // Fallback: If only 1 numeric column, we can't do a valid scatter.
                // Treat it as points along index or categorical X.
                renderLabels = rows.map((r, i) => labelCol === "Index" ? `Row ${i + 1}` : String(r[labelCol]));
                datasets.push({
                    label: valueCol,
                    data: rows.map((r, i) => ({
                        x: i,
                        y: r[valueCol]
                    })),
                    backgroundColor: 'rgba(99, 102, 241, 0.6)',
                });
            }
        } else {
            // Categorical Logic
            renderLabels = rows.map((r, i) => labelCol === "Index" ? `Row ${i + 1}` : String(r[labelCol]));

            datasets.push({
                label: valueCol,
                data: rows.map(r => r[valueCol]),
                backgroundColor: chartType === 'line' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.8)',
                borderColor: '#3b82f6',
                borderWidth: 1,
                fill: chartType === 'area'
            });
        }

        // Circular Charts Logic Override
        if (['pie', 'doughnut', 'polarArea', 'radar'].includes(chartType)) {
            const sliceRows = rows.slice(0, 10);
            renderLabels = sliceRows.map(r => String(r[labelCol]));
            datasets[0] = {
                label: valueCol,
                data: sliceRows.map(r => r[valueCol]),
                backgroundColor: [
                    '#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b',
                    '#ef4444', '#6366f1', '#14b8a6', '#f97316', '#84cc16'
                ]
            };
        }

        return {
            labels: renderLabels,
            datasets
        };
    }, [dataset, chartType]);

    // Map internal types to ChartJS types
    const getJsType = (t: string): any => {
        if (['histogram', 'column', 'lollipop'].includes(t)) return 'bar';
        if (['area', 'streamgraph', 'spline', 'step'].includes(t)) return 'line';
        if (['heatmap', 'hexbin'].includes(t)) return 'scatter';
        if (t === 'radial') return 'radar';
        return t;
    };

    const jsType = getJsType(chartType);

    // Safety check - if mapping returns simple string, check if it is valid ChartJS type
    const validJsTypes = ['bar', 'line', 'scatter', 'bubble', 'pie', 'doughnut', 'polarArea', 'radar'];
    const finalType = validJsTypes.includes(jsType) ? jsType : 'bar';

    if (!chartData) return <div className="p-10 text-center text-slate-500">No Data Available</div>;

    return (
        <div className="relative w-full h-[400px] bg-slate-900/50 rounded-xl border border-slate-800 p-4">
            <Chart
                type={finalType}
                data={chartData}
                options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'top', labels: { color: '#94a3b8' } },
                        title: { display: true, text: chartType.toUpperCase(), color: '#f8fafc' }
                    },
                    scales: ['pie', 'doughnut', 'polarArea', 'radar'].includes(finalType) ? {} : {
                        x: { grid: { color: '#334155' }, ticks: { color: '#94a3b8' } },
                        y: { grid: { color: '#334155' }, ticks: { color: '#94a3b8' } }
                    }
                }}
            />
        </div>
    );
};
