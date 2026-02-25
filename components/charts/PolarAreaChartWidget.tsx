import ApexChart from "../ApexChart";
import { defaultChartOptions } from "./config";
import { ApexOptions } from "apexcharts";

export function PolarAreaChartWidget() {
  const options: ApexOptions = {
    ...defaultChartOptions,
    stroke: { colors: ['#1e293b'] },
    fill: { opacity: 0.8 },
    labels: ['Rose A', 'Rose B', 'Rose C', 'Rose D', 'Rose E'],
    colors: ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'],
    legend: { position: 'bottom', labels: { colors: '#94a3b8' } },
    plotOptions: {
      polarArea: {
        rings: { strokeWidth: 0 },
        spokes: { strokeWidth: 0 }
      }
    },
    yaxis: { show: false }
  };

  const series = [14, 23, 21, 17, 15];

  return <ApexChart options={options} series={series} type="polarArea" width="100%" height="100%" />;
}
