import ApexChart from "../ApexChart";
import { defaultChartOptions } from "./config";
import { ApexOptions } from "apexcharts";
import { getDataSource } from "@/lib/dataSources";

interface Props { dataSourceId?: string; }

export function AreaChartWidget({ dataSourceId }: Props) {
  const ds = getDataSource(dataSourceId);

  const options: ApexOptions = {
    ...defaultChartOptions,
    stroke: { curve: 'smooth', width: 2 },
    fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.7, opacityTo: 0.1, stops: [0, 90, 100] } },
    colors: ['#10b981'],
    xaxis: { categories: ds?.categories || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] }
  };

  const series = Array.isArray(ds?.seriesData) && ds.seriesData[0]?.data
    ? ds.seriesData
    : [{ name: 'Active Users', data: [310, 400, 280, 510, 420, 1090, 1000] }];

  return <ApexChart options={options} series={series} type="area" width="100%" height="100%" />;
}
