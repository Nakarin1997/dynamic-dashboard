"use client";

import { useDashboardStore } from "@/store/dashboardStore";
import { ChartType, DashboardTemplate } from "@/types/dashboard";
import { useState } from "react";
import { 
  BarChart3, 
  LineChart, 
  PieChart, 
  Activity, 
  ScatterChart, 
  Map, 
  CandlestickChart, 
  Gauge, 
  LayoutTemplate,
  Save,
  Trash2,
  Radar,
  Plus,
  X,
} from "lucide-react";

const WIDGET_TYPES: { type: ChartType; label: string; icon: React.FC<any> }[] = [
  { type: "line", label: "Line Chart", icon: LineChart },
  { type: "bar", label: "Bar Chart", icon: BarChart3 },
  { type: "area", label: "Area Chart", icon: Activity },
  { type: "pie", label: "Pie / Donut", icon: PieChart },
  { type: "radar", label: "Radar", icon: Radar },
  { type: "scatter", label: "Scatter", icon: ScatterChart },
  { type: "bubble", label: "Bubble", icon: ScatterChart },
  { type: "heatmap", label: "Heatmap", icon: Map },
  { type: "candlestick", label: "Candlestick", icon: CandlestickChart },
  { type: "radialBar", label: "Gauge", icon: Gauge },
  { type: "mixed", label: "Mixed", icon: BarChart3 },
  { type: "treemap", label: "Treemap", icon: LayoutTemplate },
  { type: "polarArea", label: "Polar Area", icon: PieChart },
  { type: "rangeBar", label: "Range Bar", icon: BarChart3 },
  { type: "boxPlot", label: "Box Plot", icon: BarChart3 },
  { type: "columnStacked", label: "Stacked Bar", icon: BarChart3 },
  { type: "funnel", label: "Funnel", icon: Activity },
];

const DEFAULT_TEMPLATES: DashboardTemplate[] = [
  {
    id: "tpl-1",
    name: "System Overview",
    description: "Server hardware & network stats",
    widgets: [
      { i: "w1", x: 0, y: 0, w: 6, h: 4, content: { type: "area", title: "CPU Usage" } },
      { i: "w2", x: 6, y: 0, w: 6, h: 4, content: { type: "radialBar", title: "Memory Load" } },
    ]
  },
  {
    id: "tpl-2",
    name: "Sales Analytics",
    description: "Revenue and conversion rates",
    widgets: [
      { i: "w3", x: 0, y: 0, w: 8, h: 5, content: { type: "line", title: "Weekly Revenue" } },
      { i: "w4", x: 8, y: 0, w: 4, h: 5, content: { type: "pie", title: "Traffic Source" } },
    ]
  },
  {
    id: "tpl-3",
    name: "Data Science",
    description: "Heatmaps, Radars & Distributions",
    widgets: [
      { i: "w5", x: 0, y: 0, w: 6, h: 5, content: { type: "heatmap", title: "Activity Heatmap" } },
      { i: "w6", x: 6, y: 0, w: 6, h: 5, content: { type: "scatter", title: "Cluster Analysis" } },
      { i: "w7", x: 0, y: 5, w: 4, h: 5, content: { type: "radar", title: "Competency" } },
      { i: "w8", x: 4, y: 5, w: 8, h: 5, content: { type: "candlestick", title: "Market Trends" } }
    ]
  }
];

import { findNextAvailablePosition } from "./DashboardGrid";

/**
 * Find the first available position in the grid that can fit a widget of given size.
 */

export function Sidebar() {
  const { isEditMode, setActiveTemplate, activeTemplateId, addWidget, widgets, saveAsTemplate, customTemplates, deleteCustomTemplate } = useDashboardStore();
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [templateName, setTemplateName] = useState("");
  const [templateDesc, setTemplateDesc] = useState("");

  const onDragStart = (e: React.DragEvent<HTMLDivElement>, type: ChartType) => {
    e.dataTransfer.setData("widgetType", type);
    e.dataTransfer.effectAllowed = "copy";
  };

  const onClickAdd = (type: ChartType) => {
    const { x, y } = findNextAvailablePosition(widgets, 4, 4);
    addWidget({
      i: crypto.randomUUID(),
      x,
      y,
      w: 4,
      h: 4,
      minW: 3,
      minH: 3,
      content: {
        type,
        title: `New ${type.charAt(0).toUpperCase() + type.slice(1)} Chart`,
      },
    });
  };

  const handleSaveTemplate = () => {
    if (!templateName.trim()) return;
    saveAsTemplate(templateName.trim(), templateDesc.trim() || "Custom template");
    setTemplateName("");
    setTemplateDesc("");
    setShowSaveDialog(false);
  };

  const allTemplates = [...DEFAULT_TEMPLATES, ...customTemplates];

  return (
    <aside className={`w-72 border-r border-[var(--border)] bg-[#1e293b]/50 backdrop-blur-xl flex flex-col transition-all duration-300 ${isEditMode ? 'translate-x-0' : '-translate-x-full hidden'}`}>
      <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
        {/* Templates Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <LayoutTemplate size={16} />
              Templates
            </h2>
            {widgets.length > 0 && (
              <button
                onClick={() => setShowSaveDialog(true)}
                className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors px-2 py-1 rounded-md hover:bg-blue-500/10"
                title="Save current layout as template"
              >
                <Save size={14} />
                Save
              </button>
            )}
          </div>

          {/* Save Template Dialog */}
          {showSaveDialog && (
            <div className="mb-4 p-3 rounded-xl border border-blue-500/30 bg-blue-500/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-blue-400">Save as Template</span>
                <button onClick={() => setShowSaveDialog(false)} className="text-slate-400 hover:text-slate-300">
                  <X size={14} />
                </button>
              </div>
              <input
                type="text"
                placeholder="Template name"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                className="w-full px-3 py-2 mb-2 text-sm bg-slate-800 border border-slate-600 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                autoFocus
              />
              <input
                type="text"
                placeholder="Description (optional)"
                value={templateDesc}
                onChange={(e) => setTemplateDesc(e.target.value)}
                className="w-full px-3 py-2 mb-3 text-sm bg-slate-800 border border-slate-600 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={handleSaveTemplate}
                disabled={!templateName.trim()}
                className="w-full py-2 rounded-lg text-sm font-medium bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 text-white transition-colors"
              >
                Save Template
              </button>
            </div>
          )}

          <div className="space-y-3">
            {allTemplates.map((tpl) => {
              const isCustom = tpl.id.startsWith("custom-");
              return (
                <div key={tpl.id} className="relative group/tpl">
                  <button
                    onClick={() => setActiveTemplate(tpl)}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      activeTemplateId === tpl.id 
                        ? 'border-[var(--primary)] bg-[var(--primary)]/10 shadow-[0_0_15px_rgba(59,130,246,0.15)]' 
                        : 'border-[var(--border)] bg-[var(--card)]/50 hover:border-slate-500 hover:bg-[var(--card)]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="font-medium text-sm text-[var(--foreground)] flex-1">{tpl.name}</div>
                      {isCustom && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-400 font-medium">Custom</span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 mt-1">{tpl.description}</div>
                  </button>
                  {isCustom && (
                    <button
                      onClick={(e) => { e.stopPropagation(); deleteCustomTemplate(tpl.id); }}
                      className="absolute top-2 right-2 p-1 rounded text-slate-500 hover:text-red-400 hover:bg-red-400/10 opacity-0 group-hover/tpl:opacity-100 transition-all"
                      title="Delete template"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Add Widgets Section */}
        <div>
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Plus size={16} />
            Add Widgets
          </h2>
          <p className="text-xs text-slate-500 mb-4 tracking-wide">Click or drag to add</p>
          <div className="grid grid-cols-2 gap-3">
            {WIDGET_TYPES.map((widget) => {
              const Icon = widget.icon;
              return (
                <div
                  key={widget.type}
                  draggable={true}
                  onDragStart={(e) => onDragStart(e, widget.type)}
                  onClick={() => onClickAdd(widget.type)}
                  className="flex flex-col items-center justify-center p-3 rounded-xl border border-[var(--border)] bg-[var(--card)]/40 hover:bg-[var(--primary)]/20 hover:border-[var(--primary)]/50 cursor-pointer active:scale-95 transition-all group"
                >
                  <Icon className="mb-2 text-slate-400 group-hover:text-[var(--primary)] transition-colors" size={24} strokeWidth={1.5} />
                  <span className="text-xs font-medium text-slate-300 group-hover:text-slate-100">{widget.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
}
