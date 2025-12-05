import React from 'react';

export interface ChartComponentProps {
    width?: number;
    height?: number;
}

// 1. Histogram
export const HistogramChart: React.FC<ChartComponentProps> = ({ width = 320, height = 180 }) => (
    <div style={{ width, height }} className="flex items-end justify-between gap-1 p-2 bg-slate-900/50 rounded border border-slate-800">
        {[20, 45, 70, 50, 30, 60, 80, 40].map((h, i) => (
            <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-blue-500/80 hover:bg-blue-400 rounded-t-sm transition-all" />
        ))}
    </div>
);

// 2. Density
export const DensityChart: React.FC<ChartComponentProps> = ({ width = 320, height = 180 }) => (
    <div style={{ width, height }} className="flex items-end p-2 bg-slate-900/50 rounded border border-slate-800 relative overflow-hidden">
        <svg viewBox="0 0 100 50" className="w-full h-full" preserveAspectRatio="none">
            <path d="M0,50 Q25,10 50,50 T100,50" fill="rgba(59, 130, 246, 0.5)" stroke="#3b82f6" strokeWidth="1" />
        </svg>
    </div>
);

// 3. Boxplot
export const BoxplotChart: React.FC<ChartComponentProps> = ({ width = 320, height = 180 }) => (
    <div style={{ width, height }} className="flex items-center justify-around bg-slate-900/50 rounded border border-slate-800 p-4">
        {[1, 2, 3].map(i => (
            <div key={i} className="relative h-4/5 w-8 flex flex-col items-center justify-center">
                <div className="absolute top-0 bottom-0 w-0.5 bg-slate-400"></div>
                <div className="z-10 w-full h-1/2 bg-sky-500/80 border border-sky-300"></div>
                <div className="z-20 w-full h-0.5 bg-sky-900 absolute top-1/2"></div>
            </div>
        ))}
    </div>
);

// 4. Violin
export const ViolinChart: React.FC<ChartComponentProps> = ({ width = 320, height = 180 }) => (
    <div style={{ width, height }} className="flex items-center justify-around bg-slate-900/50 rounded border border-slate-800 p-4">
        {[1, 2, 3].map(i => (
            <div key={i} className="relative h-4/5 w-10 flex items-center justify-center">
                <svg viewBox="0 0 20 100" className="w-full h-full text-violet-500 fill-current opacity-80">
                    <path d="M10,0 Q20,25 10,50 Q0,75 10,100 Q20,75 10,50 Q0,25 10,0" />
                </svg>
            </div>
        ))}
    </div>
);

// 5. Scatter
export const ScatterChart: React.FC<ChartComponentProps> = ({ width = 320, height = 180 }) => (
    <div style={{ width, height }} className="relative bg-slate-900/50 rounded border border-slate-800 p-2">
        {[...Array(20)].map((_, i) => (
            <div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-emerald-400/80"
                style={{
                    left: `${Math.random() * 90}%`,
                    top: `${Math.random() * 90}%`
                }}
            />
        ))}
    </div>
);

// 6. Heatmap
export const HeatmapChart: React.FC<ChartComponentProps> = ({ width = 320, height = 180 }) => (
    <div style={{ width, height }} className="grid grid-cols-5 gap-0.5 bg-slate-900/50 rounded border border-slate-800 p-1">
        {[...Array(25)].map((_, i) => (
            <div
                key={i}
                className="rounded-sm w-full h-full"
                style={{
                    backgroundColor: `rgba(236, 72, 153, ${Math.random() * 0.8 + 0.2})`
                }}
            ></div>
        ))}
    </div>
);

// 7. Connected Scatter
export const ConnectedScatterChart: React.FC<ChartComponentProps> = ({ width = 320, height = 180 }) => (
    <div style={{ width, height }} className="relative bg-slate-900/50 rounded border border-slate-800">
        <svg className="w-full h-full p-2">
            <polyline points="10,80 30,50 50,70 70,30 90,60" fill="none" stroke="#e879f9" strokeWidth="2" />
            {[10, 30, 50, 70, 90].map((x, i) => (
                <circle key={i} cx={x} cy={[80, 50, 70, 30, 60][i]} r="3" fill="#e879f9" />
            ))}
        </svg>
    </div>
);

// 8. Barplot
export const BarplotChart: React.FC<ChartComponentProps> = ({ width = 320, height = 180 }) => (
    <div style={{ width, height }} className="flex flex-col justify-around p-2 bg-slate-900/50 rounded border border-slate-800">
        {[70, 40, 90, 60].map((w, i) => (
            <div key={i} className="h-4 bg-teal-500/80 rounded-r-md" style={{ width: `${w}%` }} />
        ))}
    </div>
);

// 9. Lollipop
export const LollipopChart: React.FC<ChartComponentProps> = ({ width = 320, height = 180 }) => (
    <div style={{ width, height }} className="flex flex-col justify-around p-2 bg-slate-900/50 rounded border border-slate-800">
        {[70, 40, 90, 60].map((w, i) => (
            <div key={i} className="relative h-4 flex items-center">
                <div className="h-0.5 bg-slate-500 absolute left-0" style={{ width: `${w}%` }}></div>
                <div className="h-3 w-3 rounded-full bg-orange-500 absolute" style={{ left: `${w}%` }}></div>
            </div>
        ))}
    </div>
);

// 10. Treemap
export const TreemapChart: React.FC<ChartComponentProps> = ({ width = 320, height = 180 }) => (
    <div style={{ width, height }} className="flex flex-wrap bg-slate-900/50 rounded border border-slate-800 overflow-hidden">
        <div className="w-1/2 h-full bg-indigo-500/80 border border-slate-900"></div>
        <div className="w-1/2 h-full flex flex-col">
            <div className="h-1/2 w-full bg-indigo-400/80 border border-slate-900"></div>
            <div className="h-1/2 w-full flex">
                <div className="w-1/2 bg-indigo-300/80 border border-slate-900"></div>
                <div className="w-1/2 bg-indigo-200/80 border border-slate-900"></div>
            </div>
        </div>
    </div>
);

// 11. Line
export const LineChart: React.FC<ChartComponentProps> = ({ width = 320, height = 180 }) => (
    <div style={{ width, height }} className="p-2 bg-slate-900/50 rounded border border-slate-800">
        <svg className="w-full h-full overflow-visible">
            <path d="M0,80 C30,70 60,10 100,40" fill="none" stroke="#22d3ee" strokeWidth="3" />
        </svg>
    </div>
);

// 12. Area
export const AreaChart: React.FC<ChartComponentProps> = ({ width = 320, height = 180 }) => (
    <div style={{ width, height }} className="p-2 bg-slate-900/50 rounded border border-slate-800">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <path d="M0,100 L0,50 C30,40 60,10 100,30 L100,100 Z" fill="rgba(34, 211, 238, 0.4)" stroke="none" />
            <path d="M0,50 C30,40 60,10 100,30" fill="none" stroke="#22d3ee" strokeWidth="1" />
        </svg>
    </div>
);

// 13. Streamgraph
export const StreamgraphChart: React.FC<ChartComponentProps> = ({ width = 320, height = 180 }) => (
    <div style={{ width, height }} className="p-2 bg-slate-900/50 rounded border border-slate-800 flex items-center">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 50">
            <path d="M0,25 Q25,5 50,25 T100,25 L100,50 Q75,30 50,50 T0,50 Z" fill="#f472b6" opacity="0.6" />
            <path d="M0,25 Q25,45 50,25 T100,25 L100,0 Q75,20 50,0 T0,0 Z" fill="#818cf8" opacity="0.6" />
        </svg>
    </div>
);

// 14. Bubble
export const BubbleChart: React.FC<ChartComponentProps> = ({ width = 320, height = 180 }) => (
    <div style={{ width, height }} className="relative bg-slate-900/50 rounded border border-slate-800 overflow-hidden">
        {[...Array(10)].map((_, i) => (
            <div
                key={i}
                className="absolute rounded-full bg-rose-500/60 border border-rose-400"
                style={{
                    left: `${Math.random() * 80 + 10}%`,
                    top: `${Math.random() * 80 + 10}%`,
                    width: `${Math.random() * 30 + 10}px`,
                    height: `${Math.random() * 30 + 10}px`
                }}
            />
        ))}
    </div>
);
