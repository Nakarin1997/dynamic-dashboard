import ApexChart from "../ApexChart";
import { defaultChartOptions } from "./config";
import { ApexOptions } from "apexcharts";

export function RangeBarChartWidget() {
  const options: ApexOptions = {
    ...defaultChartOptions,
    plotOptions: {
      bar: { horizontal: true, barHeight: '60%', borderRadius: 4 }
    },
    xaxis: { type: 'datetime' },
    colors: ['#3b82f6', '#10b981'],
    legend: { position: 'top', labels: { colors: '#94a3b8' } }
  };

  const series = [
    {
      name: 'Design',
      data: [
        { x: 'Planning', y: [new Date('2024-01-01').getTime(), new Date('2024-02-15').getTime()] },
        { x: 'Prototype', y: [new Date('2024-02-10').getTime(), new Date('2024-03-20').getTime()] },
        { x: 'Testing', y: [new Date('2024-03-15').getTime(), new Date('2024-04-30').getTime()] },
      ]
    },
    {
      name: 'Development',
      data: [
        { x: 'Backend', y: [new Date('2024-01-15').getTime(), new Date('2024-03-15').getTime()] },
        { x: 'Frontend', y: [new Date('2024-02-20').getTime(), new Date('2024-04-15').getTime()] },
        { x: 'Deploy', y: [new Date('2024-04-01').getTime(), new Date('2024-05-01').getTime()] },
      ]
    }
  ];

  return <ApexChart options={options} series={series} type="rangeBar" width="100%" height="100%" />;
}
