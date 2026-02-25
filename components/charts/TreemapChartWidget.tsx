import ApexChart from "../ApexChart";
import { defaultChartOptions } from "./config";
import { ApexOptions } from "apexcharts";

export function TreemapChartWidget() {
  const options: ApexOptions = {
    ...defaultChartOptions,
    legend: { show: false },
    colors: ['#3b82f6', '#2dd4bf', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'],
    plotOptions: {
      treemap: { distributed: true, enableShades: true }
    }
  };

  const series = [{
    data: [
      { x: 'New York', y: 218 }, { x: 'Los Angeles', y: 149 }, { x: 'Chicago', y: 86 },
      { x: 'Houston', y: 64 }, { x: 'Phoenix', y: 53 }, { x: 'Philadelphia', y: 51 },
      { x: 'San Antonio', y: 44 }, { x: 'San Diego', y: 38 }, { x: 'Dallas', y: 35 },
      { x: 'San Jose', y: 28 }, { x: 'Austin', y: 22 }, { x: 'Jacksonville', y: 17 }
    ]
  }];

  return <ApexChart options={options} series={series} type="treemap" width="100%" height="100%" />;
}
