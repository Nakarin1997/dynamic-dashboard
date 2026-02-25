import ApexChart from "../ApexChart";
import { defaultChartOptions } from "./config";
import { ApexOptions } from "apexcharts";
import { getDataSource } from "@/lib/dataSources";

interface Props { dataSourceId?: string; }

export function LineChartWidget({ dataSourceId }: Props) {
  const ds = getDataSource(dataSourceId);
  
  const options: ApexOptions = {
    ...defaultChartOptions,
    stroke: { curve: 'smooth', width: 3 },
    colors: ['#3b82f6', '#2dd4bf'],
    xaxis: { categories: ds?.categories || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'] }
  };

  const series = ds?.seriesData && !Array.isArray(ds.seriesData[0]?.data ? undefined : ds.seriesData)
    ? ds.seriesData
    : [
        { name: 'Series A', data: [31, 40, 28, 51, 42, 109, 100] },
        { name: 'Series B', data: [11, 32, 45, 32, 34, 52, 41] }
      ];

  return <ApexChart options={options} series={series} type="line" width="100%" height="100%" />;
}
