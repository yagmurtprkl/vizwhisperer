import React, { useState } from 'react';

type FlowType = 'data' | 'visual';

interface DashboardLayoutProps {
    children: React.ReactNode;
    activeFlow: FlowType;
    onNavigate: (flow: FlowType) => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, activeFlow, onNavigate }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex overflow-hidden font-sans selection:bg-blue-500/30">
            {/* Mobile Sidebar Overlay */}
            <div
                className={`fixed inset-0 bg-slate-950/80 z-20 transition-opacity lg:hidden ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={() => setIsSidebarOpen(false)}
            />

            {/* Sidebar */}
            <aside
                className={`
          fixed lg:relative z-30 w-64 h-full bg-slate-900 border-r border-slate-700/50 
          transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
            >
                <div className="p-6 border-b border-slate-800 flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <span className="font-black text-white text-lg">V</span>
                    </div>
                    <h1 className="text-xl font-bold tracking-tight">VizWhisperer</h1>
                </div>

                <nav className="p-4 space-y-2">
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">Workflows</div>

                    <button
                        onClick={() => onNavigate('data')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${activeFlow === 'data'
                                ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20 shadow-sm'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                            }`}
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
                        <span className="font-medium">Data-first Flow</span>
                    </button>

                    <button
                        onClick={() => onNavigate('visual')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${activeFlow === 'visual'
                                ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20 shadow-sm'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                            }`}
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        <span className="font-medium">Visual-first Flow</span>
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Top Header */}
                <header className="bg-slate-900 border-b border-slate-700/50 h-16 flex items-center justify-between px-6 lg:px-8">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="lg:hidden p-2 text-slate-400 hover:bg-slate-800 rounded">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>
                        <h2 className="text-lg font-medium text-slate-200">
                            {activeFlow === 'data' ? 'From Data to Visualization' : 'From Image to Code Intent'}
                        </h2>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="h-6 w-px bg-slate-700 mx-2"></div>
                        <button className="text-slate-400 hover:text-white transition">
                            <span className="sr-only">Toggle Theme</span>
                            {/* Fixed to dark mode for now, but UI present */}
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                        </button>
                    </div>
                </header>

                {/* Workspace */}
                <main className="flex-1 overflow-auto p-6 lg:p-8">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};
