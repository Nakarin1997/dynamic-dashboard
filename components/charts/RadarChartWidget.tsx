import ApexChart from "../ApexChart";
import { defaultChartOptions } from "./config";
import { ApexOptions } from "apexcharts";

export function RadarChartWidget() {
  const options: ApexOptions = {
    ...defaultChartOptions,
    chart: { ...defaultChartOptions.chart, toolbar: { show: false } }, // inherit
    stroke: { width: 2 },
    fill: { opacity: 0.2 },
    markers: { size: 4 },
    xaxis: {
      categories: ['Math', 'Physics', 'English', 'History', 'Programming', 'Design']
    },
    yaxis: { show: false },
    plotOptions: {
      radar: {
        polygons: {
          strokeColors: '#334155',
          connectorColors: '#334155'
        }
      }
    }
  };

  const series = [
    { name: 'Student A', data: [80, 50, 30, 40, 100, 20] },
    { name: 'Student B', data: [20, 30, 80, 90, 40, 80] },
  ];

  return <ApexChart options={options} series={series} type="radar" width="100%" height="100%" />;
}
