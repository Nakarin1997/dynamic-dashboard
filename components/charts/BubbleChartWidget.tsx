import ApexChart from "../ApexChart";
import { defaultChartOptions } from "./config";
import { ApexOptions } from "apexcharts";

export function BubbleChartWidget() {
  function generateData(baseval: number, count: number, yrange: { min: number; max: number }) {
    const series = [];
    let i = 0;
    while (i < count) {
      const x = Math.floor(Math.random() * (750 - 1 + 1)) + 1;
      const y = Math.floor(Math.random() * (yrange.max - yrange.min + 1)) + yrange.min;
      const z = Math.floor(Math.random() * (75 - 15 + 1)) + 15;
      series.push([x, y, z]);
      baseval += 86400000;
      i++;
    }
    return series;
  }

  const options: ApexOptions = {
    ...defaultChartOptions,
    fill: { opacity: 0.8 },
    xaxis: { tickAmount: 12, type: 'category' },
    yaxis: { max: 70 },
    colors: ['#3b82f6', '#10b981', '#f59e0b'],
  };

  const series = [
    { name: 'Product 1', data: generateData(new Date('11 Feb 2017 GMT').getTime(), 20, { min: 10, max: 60 }) },
    { name: 'Product 2', data: generateData(new Date('11 Feb 2017 GMT').getTime(), 20, { min: 10, max: 60 }) },
    { name: 'Product 3', data: generateData(new Date('11 Feb 2017 GMT').getTime(), 20, { min: 10, max: 60 }) },
  ];

  return <ApexChart options={options} series={series} type="bubble" width="100%" height="100%" />;
}
