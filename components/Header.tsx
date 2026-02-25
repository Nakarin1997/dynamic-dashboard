"use client";

import { useDashboardStore } from "@/store/dashboardStore";
import { LayoutDashboard, Settings2, Eye } from "lucide-react";

export function Header() {
  const { isEditMode, setEditMode } = useDashboardStore();

  return (
    <header className="h-16 border-b border-[var(--border)] bg-[#1e293b]/80 backdrop-blur-md flex items-center justify-between px-6 z-10 sticky top-0">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <LayoutDashboard className="text-white" size={20} strokeWidth={2} />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-[var(--foreground)]">Dynamic<span className="text-[var(--primary)]">Dash</span></h1>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button
          onClick={() => setEditMode(!isEditMode)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            isEditMode 
              ? 'bg-[var(--primary)] text-white shadow-lg shadow-blue-500/25 border border-blue-400/50' 
              : 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700'
          }`}
        >
          {isEditMode ? (
            <>
              <Eye size={16} />
              <span>Preview Mode</span>
            </>
          ) : (
            <>
              <Settings2 size={16} />
              <span>Edit Layout</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
