import { create } from 'zustand';
import { DashboardWidget, DashboardTemplate } from '../types/dashboard';

interface DashboardState {
  widgets: DashboardWidget[];
  isEditMode: boolean;
  activeTemplateId: string | null;
  customTemplates: DashboardTemplate[];
  
  // Actions
  setWidgets: (widgets: DashboardWidget[]) => void;
  addWidget: (widget: DashboardWidget) => void;
  removeWidget: (id: string) => void;
  updateWidget: (id: string, updates: Partial<DashboardWidget['content']>) => void;
  updateWidgetLayout: (layout: any[]) => void;
  
  setEditMode: (isEditMode: boolean) => void;
  setActiveTemplate: (template: DashboardTemplate) => void;
  
  // Custom template actions
  saveAsTemplate: (name: string, description: string) => void;
  deleteCustomTemplate: (id: string) => void;
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  widgets: [],
  isEditMode: true,
  activeTemplateId: null,
  customTemplates: [],

  setWidgets: (widgets) => set({ widgets }),
  
  addWidget: (widget) => set((state) => ({ 
    widgets: [...state.widgets, widget] 
  })),
  
  removeWidget: (id) => set((state) => ({ 
    widgets: state.widgets.filter(w => w.i !== id) 
  })),

  updateWidget: (id, updates) => set((state) => ({
    widgets: state.widgets.map(w => 
      w.i === id ? { ...w, content: { ...w.content, ...updates } } : w
    )
  })),
  
  updateWidgetLayout: (layout) => set((state) => {
    const updatedWidgets = state.widgets.map(w => {
      const layoutItem = layout.find((l: any) => l.i === w.i);
      if (layoutItem) {
        return { ...w, x: layoutItem.x, y: layoutItem.y, w: layoutItem.w, h: layoutItem.h };
      }
      return w;
    });
    return { widgets: updatedWidgets };
  }),
  
  setEditMode: (isEditMode) => set({ isEditMode }),
  
  setActiveTemplate: (template) => set({ 
    widgets: template.widgets.map(w => ({ ...w })), // clone
    activeTemplateId: template.id
  }),

  saveAsTemplate: (name, description) => {
    const state = get();
    if (state.widgets.length === 0) return;
    const newTemplate: DashboardTemplate = {
      id: `custom-${crypto.randomUUID()}`,
      name,
      description,
      widgets: state.widgets.map(w => ({ ...w, content: { ...w.content } })),
    };
    set((s) => ({ customTemplates: [...s.customTemplates, newTemplate] }));
  },

  deleteCustomTemplate: (id) => set((state) => ({
    customTemplates: state.customTemplates.filter(t => t.id !== id),
  })),
}));
