import ApexChart from "../ApexChart";
import { defaultChartOptions } from "./config";
import { ApexOptions } from "apexcharts";

export function MixedChartWidget() {
  const options: ApexOptions = {
    ...defaultChartOptions,
    stroke: { width: [0, 2, 5], curve: 'smooth' },
    plotOptions: { bar: { columnWidth: '50%' } },
    fill: {
      opacity: [0.85, 0.25, 1],
      gradient: {
        inverseColors: false,
        shade: 'light',
        type: "vertical",
        opacityFrom: 0.85,
        opacityTo: 0.55,
        stops: [0, 100, 100, 100]
      }
    },
    labels: ['01/01/2003', '02/01/2003', '03/01/2003', '04/01/2003', '05/01/2003', '06/01/2003', '07/01/2003',
      '08/01/2003', '09/01/2003', '10/01/2003', '11/01/2003'
    ],
    markers: { size: 0 },
    xaxis: { type: 'datetime' },
    yaxis: { title: { text: 'Points', style: { color: '#94a3b8' } }, min: 0 },
    colors: ['#3b82f6', '#10b981', '#f59e0b']
  };

  const series = [
    { name: 'Income', type: 'column', data: [23, 11, 22, 27, 13, 22, 37, 21, 44, 22, 30] },
    { name: 'Cashflow', type: 'area', data: [44, 55, 41, 67, 22, 43, 21, 41, 56, 27, 43] },
    { name: 'Revenue', type: 'line', data: [30, 25, 36, 30, 45, 35, 64, 52, 59, 36, 39] }
  ];

  return <ApexChart options={options} series={series} type="line" width="100%" height="100%" />;
}
