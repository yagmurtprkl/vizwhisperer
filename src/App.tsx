import { useState } from "react";
import { DataFirstWorkflow } from "./workflows/DataFirst/DataFirstWorkflow";
import { VisualFirstWorkflow } from "./workflows/VisualFirst/VisualFirstWorkflow";

function App() {
  const [activeTab, setActiveTab] = useState<"data" | "visual">("data");

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans selection:bg-blue-500/30">

      {/* SIDEBAR */}
      <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 z-20 shadow-xl shadow-black/50">
        <div className="p-8 border-b border-slate-800/50">
          <div className="flex items-center gap-3 text-blue-400 mb-1">
            <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white leading-none">
              Viz<br /><span className="text-slate-400 font-normal">Whisperer</span>
            </h1>
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-3 overflow-y-auto">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1 mb-2">Workflows</div>

          <button
            onClick={() => setActiveTab("data")}
            className={`w-full text-left p-4 rounded-xl flex items-center gap-4 transition-all duration-200 group border ${activeTab === "data"
                ? "bg-slate-800 border-blue-500/50 shadow-lg shadow-blue-500/10"
                : "border-transparent text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
              }`}
          >
            <div className={`p-2 rounded-lg ${activeTab === 'data' ? 'bg-blue-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
            </div>
            <div>
              <div className={`font-bold ${activeTab === 'data' ? 'text-white' : 'text-slate-300'}`}>Data First</div>
              <div className="text-[11px] opacity-60">Analyze Dataset</div>
            </div>
          </button>

          <button
            onClick={() => setActiveTab("visual")}
            className={`w-full text-left p-4 rounded-xl flex items-center gap-4 transition-all duration-200 group border ${activeTab === "visual"
                ? "bg-slate-800 border-violet-500/50 shadow-lg shadow-violet-500/10"
                : "border-transparent text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
              }`}
          >
            <div className={`p-2 rounded-lg ${activeTab === 'visual' ? 'bg-violet-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            </div>
            <div>
              <div className={`font-bold ${activeTab === 'visual' ? 'text-white' : 'text-slate-300'}`}>Visual First</div>
              <div className="text-[11px] opacity-60">Reverse Engineer</div>
            </div>
          </button>
        </nav>

        <div className="p-6">
          <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-indigo-500/20">
            <h4 className="text-white font-bold text-sm mb-1">VizWhisperer Pro</h4>
            <p className="text-[10px] text-indigo-200 mb-2">Unlock advanced AI analysis.</p>
            <button className="w-full py-2 bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold rounded-lg transition-colors">Upgrade Plan</button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 overflow-y-auto relative scroll-smooth bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
        <div className="max-w-7xl mx-auto p-8 lg:p-12 min-h-full">
          {activeTab === "data" ? <DataFirstWorkflow /> : <VisualFirstWorkflow />}
        </div>
      </main>
    </div>
  );
}

export default App;
