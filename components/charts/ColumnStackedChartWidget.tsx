import ApexChart from "../ApexChart";
import { defaultChartOptions } from "./config";
import { ApexOptions } from "apexcharts";

export function ColumnStackedChartWidget() {
  const options: ApexOptions = {
    ...defaultChartOptions,
    chart: { ...defaultChartOptions.chart, stacked: true },
    plotOptions: { bar: { borderRadius: 4 } },
    colors: ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'],
    xaxis: { categories: ['Q1', 'Q2', 'Q3', 'Q4'] },
    legend: { position: 'top', labels: { colors: '#94a3b8' } }
  };

  const series = [
    { name: 'Product A', data: [44, 55, 41, 67] },
    { name: 'Product B', data: [13, 23, 20, 8] },
    { name: 'Product C', data: [11, 17, 15, 15] },
    { name: 'Product D', data: [21, 7, 25, 13] },
  ];

  return <ApexChart options={options} series={series} type="bar" width="100%" height="100%" />;
}
