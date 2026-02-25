import ApexChart from "../ApexChart";
import { defaultChartOptions } from "./config";
import { ApexOptions } from "apexcharts";

export function FunnelChartWidget() {
  const options: ApexOptions = {
    ...defaultChartOptions,
    chart: { ...defaultChartOptions.chart, type: 'bar' },
    plotOptions: {
      bar: { borderRadius: 0, horizontal: true, barHeight: '80%', isFunnel: true }
    },
    colors: ['#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#c084fc', '#d8b4fe'],
    xaxis: { categories: ['Sourced', 'Screened', 'Assessed', 'HR Interview', 'Technical', 'Hired'] },
    legend: { show: false }
  };

  const series = [{
    name: 'Funnel',
    data: [1380, 1100, 990, 880, 740, 548],
  }];

  return <ApexChart options={options} series={series} type="bar" width="100%" height="100%" />;
}
