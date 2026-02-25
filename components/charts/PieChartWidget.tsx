import ApexChart from "../ApexChart";
import { defaultChartOptions } from "./config";
import { ApexOptions } from "apexcharts";
import { getDataSource } from "@/lib/dataSources";

interface Props { dataSourceId?: string; }

export function PieChartWidget({ dataSourceId }: Props) {
  const ds = getDataSource(dataSourceId);
  
  // For pie/donut, series is a flat number array
  const isPieData = Array.isArray(ds?.seriesData) && typeof ds.seriesData[0] === 'number';

  const options: ApexOptions = {
    ...defaultChartOptions,
    plotOptions: {
      pie: { donut: { size: '65%' }, expandOnClick: true }
    },
    stroke: { show: true, colors: ['#1e293b'], width: 2 },
    labels: isPieData ? ds!.categories : ['Desktop', 'Mobile', 'Tablet'],
    colors: ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'],
    legend: { position: 'bottom', labels: { colors: '#94a3b8' } },
    grid: { show: false }
  };

  const series = isPieData ? ds!.seriesData : [44, 55, 13];

  return <ApexChart options={options} series={series} type="donut" width="100%" height="100%" />;
}
