"use client";

import { useDashboardStore } from "@/store/dashboardStore";
import { GridLayout, useContainerWidth } from "react-grid-layout";
import { WidgetRenderer } from "./WidgetRenderer";
import { ChartType } from "@/types/dashboard";
import { useCallback, useState } from "react";

/**
 * Find the first available position in the grid that can fit a widget of given size.
 * Fills rows left-to-right before moving down.
 */
function findNextAvailablePosition(
  widgets: { x: number; y: number; w: number; h: number }[],
  newW: number,
  newH: number,
  cols: number = 12
): { x: number; y: number } {
  if (widgets.length === 0) return { x: 0, y: 0 };
  const maxY = widgets.reduce((max, w) => Math.max(max, w.y + w.h), 0);
  const gridRows = maxY + newH + 1;
  const occupied: boolean[][] = Array.from({ length: gridRows }, () => Array(cols).fill(false));
  for (const w of widgets) {
    for (let row = w.y; row < w.y + w.h; row++) {
      for (let col = w.x; col < w.x + w.w; col++) {
        if (row < gridRows && col < cols) occupied[row][col] = true;
      }
    }
  }
  for (let row = 0; row < gridRows; row++) {
    for (let col = 0; col <= cols - newW; col++) {
      let fits = true;
      outer: for (let dy = 0; dy < newH; dy++) {
        for (let dx = 0; dx < newW; dx++) {
          if (row + dy >= gridRows || occupied[row + dy][col + dx]) { fits = false; break outer; }
        }
      }
      if (fits) return { x: col, y: row };
    }
  }
  return { x: 0, y: maxY };
}

export { findNextAvailablePosition };

export function DashboardGrid() {
  const { widgets, updateWidgetLayout, isEditMode, addWidget } = useDashboardStore();
  const { width, containerRef, mounted } = useContainerWidth();
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = "copy";
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    const type = e.dataTransfer?.getData("widgetType") as ChartType;
    if (type) {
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
    }
  }, [widgets, addWidget]);

  const onLayoutChange = useCallback((layout: any) => {
    updateWidgetLayout([...layout]);
  }, [updateWidgetLayout]);

  if (!mounted) return null;

  return (
    <div
      ref={containerRef as any}
      className={`min-h-full p-4 transition-colors duration-200 ${isDragOver ? 'bg-blue-500/5 ring-2 ring-inset ring-blue-500/20 rounded-xl' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {widgets.length === 0 && (
        <div
          className={`flex flex-col items-center justify-center h-[60vh] text-center border-2 border-dashed rounded-2xl transition-colors ${isDragOver ? 'border-blue-500/50 bg-blue-500/5' : 'border-slate-700/50'}`}
        >
          <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-4 border border-slate-700">
            <svg className="w-8 h-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-slate-300 mb-2">
            {isDragOver ? 'Drop here to add widget!' : 'Empty Dashboard'}
          </h2>
          <p className="text-slate-500 max-w-sm">
            Click a widget type from the sidebar to add it, or select a template to get started.
          </p>
        </div>
      )}

      {width > 0 && widgets.length > 0 && (
        <GridLayout
          className="layout"
          layout={widgets}
          width={width}
          gridConfig={{
            cols: 12,
            rowHeight: 60,
            margin: [16, 16] as [number, number],
          }}
          dragConfig={{
            enabled: isEditMode,
            handle: ".widget-drag-handle",
          }}
          resizeConfig={{
            enabled: isEditMode,
          }}
          onLayoutChange={onLayoutChange}
        >
          {widgets.map((widget) => (
            <div key={widget.i}>
              <div className={`w-full h-full ${isEditMode ? "widget-drag-handle cursor-move" : ""}`}>
                <WidgetRenderer widget={widget} />
              </div>
            </div>
          ))}
        </GridLayout>
      )}

      {widgets.length > 0 && isDragOver && (
        <div className="mt-4 p-8 border-2 border-dashed border-blue-500/50 rounded-xl bg-blue-500/5 text-center">
          <p className="text-blue-400 font-medium">Drop here to add widget</p>
        </div>
      )}
    </div>
  );
}
