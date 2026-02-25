import ApexChart from "../ApexChart";
import { defaultChartOptions } from "./config";
import { ApexOptions } from "apexcharts";

export function BoxPlotChartWidget() {
  const options: ApexOptions = {
    ...defaultChartOptions,
    plotOptions: {
      boxPlot: {
        colors: {
          upper: '#3b82f6',
          lower: '#10b981'
        }
      }
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May']
    }
  };

  const series = [{
    type: 'boxPlot' as any,
    data: [
      { x: 'Jan', y: [54, 66, 69, 75, 88] },
      { x: 'Feb', y: [43, 65, 69, 76, 81] },
      { x: 'Mar', y: [31, 39, 45, 51, 59] },
      { x: 'Apr', y: [39, 46, 55, 65, 71] },
      { x: 'May', y: [29, 31, 35, 39, 44] },
    ]
  }];

  return <ApexChart options={options} series={series} type="boxPlot" width="100%" height="100%" />;
}
