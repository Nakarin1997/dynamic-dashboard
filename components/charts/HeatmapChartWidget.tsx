import ApexChart from "../ApexChart";
import { defaultChartOptions } from "./config";
import { ApexOptions } from "apexcharts";

function generateData(count: number, yrange: { min: number; max: number }) {
  let i = 0;
  let series = [];
  while (i < count) {
    let x = 'W' + (i + 1).toString();
    let y = Math.floor(Math.random() * (yrange.max - yrange.min + 1)) + yrange.min;
    series.push({ x, y });
    i++;
  }
  return series;
}

export function HeatmapChartWidget() {
  const options: ApexOptions = {
    ...defaultChartOptions,
    dataLabels: { enabled: false },
    colors: ["#008FFB"],
    xaxis: { type: 'category' }
  };

  const series = [
    { name: 'Metric 1', data: generateData(8, { min: 0, max: 90 }) },
    { name: 'Metric 2', data: generateData(8, { min: 0, max: 90 }) },
    { name: 'Metric 3', data: generateData(8, { min: 0, max: 90 }) },
    { name: 'Metric 4', data: generateData(8, { min: 0, max: 90 }) },
  ];

  return <ApexChart options={options} series={series} type="heatmap" width="100%" height="100%" />;
}
