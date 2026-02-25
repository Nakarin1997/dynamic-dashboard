"use client";

import { DashboardWidget } from "@/types/dashboard";
import { useDashboardStore } from "@/store/dashboardStore";
import { X, Settings2, Pencil, Check, ChevronDown } from "lucide-react";
import dynamic from "next/dynamic";
import { Suspense, useState, useRef, useEffect } from "react";
import { DATA_SOURCES, getDataSourcesByCategory } from "@/lib/dataSources";

// Dynamically import charts
const LineChart = dynamic(() => import("./charts/LineChartWidget").then(m => m.LineChartWidget), { ssr: false });
const BarChart = dynamic(() => import("./charts/BarChartWidget").then(m => m.BarChartWidget), { ssr: false });
const AreaChart = dynamic(() => import("./charts/AreaChartWidget").then(m => m.AreaChartWidget), { ssr: false });
const PieChart = dynamic(() => import("./charts/PieChartWidget").then(m => m.PieChartWidget), { ssr: false });
const RadarChart = dynamic(() => import("./charts/RadarChartWidget").then(m => m.RadarChartWidget), { ssr: false });
const ScatterChart = dynamic(() => import("./charts/ScatterChartWidget").then(m => m.ScatterChartWidget), { ssr: false });
const HeatmapChart = dynamic(() => import("./charts/HeatmapChartWidget").then(m => m.HeatmapChartWidget), { ssr: false });
const CandlestickChart = dynamic(() => import("./charts/CandlestickChartWidget").then(m => m.CandlestickChartWidget), { ssr: false });
const RadialBarChart = dynamic(() => import("./charts/RadialBarChartWidget").then(m => m.RadialBarChartWidget), { ssr: false });
const MixedChart = dynamic(() => import("./charts/MixedChartWidget").then(m => m.MixedChartWidget), { ssr: false });
const TreemapChart = dynamic(() => import("./charts/TreemapChartWidget").then(m => m.TreemapChartWidget), { ssr: false });
const PolarAreaChart = dynamic(() => import("./charts/PolarAreaChartWidget").then(m => m.PolarAreaChartWidget), { ssr: false });
const RangeBarChart = dynamic(() => import("./charts/RangeBarChartWidget").then(m => m.RangeBarChartWidget), { ssr: false });
const BoxPlotChart = dynamic(() => import("./charts/BoxPlotChartWidget").then(m => m.BoxPlotChartWidget), { ssr: false });
const ColumnStackedChart = dynamic(() => import("./charts/ColumnStackedChartWidget").then(m => m.ColumnStackedChartWidget), { ssr: false });
const FunnelChart = dynamic(() => import("./charts/FunnelChartWidget").then(m => m.FunnelChartWidget), { ssr: false });
const BubbleChart = dynamic(() => import("./charts/BubbleChartWidget").then(m => m.BubbleChartWidget), { ssr: false });

interface Props {
  widget: DashboardWidget;
}

export function WidgetRenderer({ widget }: Props) {
  const { isEditMode, removeWidget, updateWidget } = useDashboardStore();
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editTitle, setEditTitle] = useState(widget.content.title);
  const [showSettings, setShowSettings] = useState(false);
  const titleInputRef = useRef<HTMLInputElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isEditingTitle && titleInputRef.current) {
      titleInputRef.current.focus();
      titleInputRef.current.select();
    }
  }, [isEditingTitle]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setShowSettings(false);
      }
    }
    if (showSettings) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [showSettings]);

  const handleSaveTitle = () => {
    if (editTitle.trim()) {
      updateWidget(widget.i, { title: editTitle.trim() });
    } else {
      setEditTitle(widget.content.title);
    }
    setIsEditingTitle(false);
  };

  const handleDataSourceChange = (dsId: string) => {
    updateWidget(widget.i, { dataSource: dsId });
    setShowSettings(false);
  };

  const categorizedSources = getDataSourcesByCategory();
  const currentDataSource = DATA_SOURCES.find(ds => ds.id === widget.content.dataSource);

  const renderChart = () => {
    const dsId = widget.content.dataSource;
    switch (widget.content.type) {
      case 'line': return <LineChart dataSourceId={dsId} />;
      case 'bar': return <BarChart dataSourceId={dsId} />;
      case 'area': return <AreaChart dataSourceId={dsId} />;
      case 'pie': return <PieChart dataSourceId={dsId} />;
      case 'radar': return <RadarChart />;
      case 'scatter': return <ScatterChart />;
      case 'heatmap': return <HeatmapChart />;
      case 'candlestick': return <CandlestickChart />;
      case 'radialBar': return <RadialBarChart dataSourceId={dsId} />;
      case 'mixed': return <MixedChart />;
      case 'treemap': return <TreemapChart />;
      case 'polarArea': return <PolarAreaChart />;
      case 'rangeBar': return <RangeBarChart />;
      case 'boxPlot': return <BoxPlotChart />;
      case 'columnStacked': return <ColumnStackedChart />;
      case 'funnel': return <FunnelChart />;
      case 'bubble': return <BubbleChart />;
      default: return <div className="text-slate-500">Unsupported Chart Type</div>;
    }
  };

  return (
    <div className="w-full h-full relative group flex flex-col bg-[var(--card)] rounded-xl border border-[var(--border)] shadow-md transition-shadow hover:shadow-lg overflow-hidden backdrop-blur-sm bg-opacity-95">
      {/* Widget Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)]/50 bg-[#1e293b]/80 z-10 w-full">
        {/* Editable Title */}
        <div className="flex-1 min-w-0 mr-2">
          {isEditingTitle && isEditMode ? (
            <div className="flex items-center gap-1">
              <input
                ref={titleInputRef}
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSaveTitle(); if (e.key === 'Escape') { setEditTitle(widget.content.title); setIsEditingTitle(false); } }}
                onBlur={handleSaveTitle}
                className="flex-1 bg-slate-700 border border-slate-600 rounded px-2 py-1 text-sm text-white focus:outline-none focus:border-blue-500"
                onMouseDown={(e) => e.stopPropagation()}
              />
            </div>
          ) : (
            <h3 
              className={`font-medium text-sm text-[var(--foreground)] truncate ${isEditMode ? 'cursor-pointer hover:text-blue-400 transition-colors' : ''}`}
              onDoubleClick={() => { if (isEditMode) { setEditTitle(widget.content.title); setIsEditingTitle(true); } }}
              title={isEditMode ? "Double-click to rename" : undefined}
            >
              {widget.content.title}
              {isEditMode && <Pencil className="inline ml-1.5 opacity-0 group-hover:opacity-50" size={12} />}
            </h3>
          )}
        </div>

        {/* Action buttons */}
        {isEditMode && (
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => setShowSettings(!showSettings)}
              onMouseDown={(e) => e.stopPropagation()}
              className="text-slate-400 hover:text-blue-400 hover:bg-blue-400/10 p-1.5 rounded-md transition-all cursor-pointer"
              title="Widget Settings"
            >
              <Settings2 size={14} />
            </button>
            <button
              onClick={() => removeWidget(widget.i)}
              onMouseDown={(e) => e.stopPropagation()}
              className="text-slate-400 hover:text-red-400 hover:bg-red-400/10 p-1.5 rounded-md transition-all cursor-pointer"
              title="Remove Widget"
            >
              <X size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Settings Panel (dropdown) */}
      {showSettings && (
        <div
          ref={settingsRef}
          className="absolute top-12 right-2 z-50 w-64 max-h-72 overflow-y-auto bg-slate-800 border border-slate-600 rounded-xl shadow-xl p-3"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Select Data Source</div>
          
          {currentDataSource && (
            <div className="mb-2 px-2 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/30 text-xs text-blue-300">
              Current: {currentDataSource.label}
            </div>
          )}

          {Object.entries(categorizedSources).map(([category, sources]) => (
            <div key={category} className="mb-2">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2 py-1">{category}</div>
              {sources.map((ds) => (
                <button
                  key={ds.id}
                  onClick={() => handleDataSourceChange(ds.id)}
                  className={`w-full text-left px-2 py-1.5 rounded-lg text-xs transition-colors ${
                    widget.content.dataSource === ds.id 
                      ? 'bg-blue-500/20 text-blue-300' 
                      : 'text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {ds.label}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Widget Body */}
      <div className="flex-1 px-2 pb-2 min-h-0 relative">
        <Suspense fallback={<div className="flex h-full w-full items-center justify-center text-slate-500 flex-col">Loading...</div>}>
          {renderChart()}
        </Suspense>
      </div>
    </div>
  );
}
