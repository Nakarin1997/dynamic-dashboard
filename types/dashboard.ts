export type ChartType = 
  | 'line'
  | 'bar'
  | 'area'
  | 'pie'
  | 'radar'
  | 'scatter'
  | 'heatmap'
  | 'candlestick'
  | 'radialBar'
  | 'mixed'
  | 'treemap'
  | 'polarArea'
  | 'rangeBar'
  | 'boxPlot'
  | 'columnStacked'
  | 'funnel'
  | 'bubble';

export interface WidgetContent {
  title: string;
  type: ChartType;
  dataSource?: string;
  config?: Record<string, any>;
}

export interface DashboardWidget {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minW?: number;
  minH?: number;
  content: WidgetContent;
}

export interface DashboardTemplate {
  id: string;
  name: string;
  description: string;
  widgets: DashboardWidget[];
}
