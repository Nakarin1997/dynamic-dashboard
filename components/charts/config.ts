import { ApexOptions } from "apexcharts";

export const defaultChartOptions: ApexOptions = {
  chart: {
    background: "transparent",
    toolbar: { show: false },
    zoom: { enabled: false },
    animations: { enabled: true }
  },
  theme: {
    mode: 'dark',
    palette: 'palette1',
  },
  grid: {
    show: true,
    borderColor: 'rgba(255,255,255,0.05)',
    strokeDashArray: 4,
  },
  dataLabels: {
    enabled: false
  },
  tooltip: {
    theme: 'dark'
  }
};
