import ApexChart from "../ApexChart";
import { defaultChartOptions } from "./config";
import { ApexOptions } from "apexcharts";
import { getDataSource } from "@/lib/dataSources";

interface Props { dataSourceId?: string; }

export function RadialBarChartWidget({ dataSourceId }: Props) {
  const ds = getDataSource(dataSourceId);
  const isPieData = Array.isArray(ds?.seriesData) && typeof ds.seriesData[0] === 'number';

  const options: ApexOptions = {
    ...defaultChartOptions,
    plotOptions: {
      radialBar: {
        startAngle: -135, endAngle: 135,
        hollow: { margin: 15, size: '65%', background: 'transparent' },
        track: { background: '#334155', strokeWidth: '100%' },
        dataLabels: {
          show: true,
          name: { offsetY: 20, show: true, color: '#94a3b8', fontSize: '12px' },
          value: { offsetY: -10, color: '#f8fafc', fontSize: '28px', show: true }
        }
      }
    },
    fill: {
      type: 'gradient',
      gradient: { shade: 'dark', type: 'horizontal', shadeIntensity: 0.5, gradientToColors: ['#2dd4bf'], inverseColors: true, opacityFrom: 1, opacityTo: 1, stops: [0, 100] }
    },
    stroke: { lineCap: 'round' },
    labels: isPieData ? ds!.categories?.slice(0, 1) : ['Performance'],
    colors: ['#3b82f6']
  };

  const series = isPieData ? [ds!.seriesData[0]] : [76];

  return <ApexChart options={options} series={series} type="radialBar" width="100%" height="100%" />;
}
