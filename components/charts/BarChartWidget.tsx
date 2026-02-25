import ApexChart from "../ApexChart";
import { defaultChartOptions } from "./config";
import { ApexOptions } from "apexcharts";
import { getDataSource } from "@/lib/dataSources";

interface Props { dataSourceId?: string; }

export function BarChartWidget({ dataSourceId }: Props) {
  const ds = getDataSource(dataSourceId);

  const options: ApexOptions = {
    ...defaultChartOptions,
    plotOptions: { bar: { borderRadius: 4, horizontal: false } },
    colors: ['#8b5cf6', '#ec4899'],
    xaxis: { categories: ds?.categories || ['Q1', 'Q2', 'Q3', 'Q4'] }
  };

  const series = Array.isArray(ds?.seriesData) && ds.seriesData[0]?.data
    ? ds.seriesData
    : [
        { name: 'Net Profit', data: [44, 55, 57, 56] },
        { name: 'Revenue', data: [76, 85, 101, 98] },
      ];

  return <ApexChart options={options} series={series} type="bar" width="100%" height="100%" />;
}
