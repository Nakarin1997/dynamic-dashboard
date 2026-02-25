// Mock data sources for charts - users can pick which dataset to display

export interface DataSource {
  id: string;
  label: string;
  category: string;
  seriesData: any; // ApexCharts series format
  categories?: string[];
}

export const DATA_SOURCES: DataSource[] = [
  // Sales data
  {
    id: "sales-monthly",
    label: "Monthly Sales",
    category: "Sales",
    seriesData: [
      { name: "Revenue", data: [44, 55, 57, 56, 61, 58, 63, 60, 66] },
      { name: "Profit", data: [35, 41, 36, 26, 45, 48, 52, 53, 41] },
    ],
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
  },
  {
    id: "sales-weekly",
    label: "Weekly Sales",
    category: "Sales",
    seriesData: [
      { name: "This Week", data: [31, 40, 28, 51, 42, 109, 100] },
      { name: "Last Week", data: [11, 32, 45, 32, 34, 52, 41] },
    ],
    categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  // Traffic data
  {
    id: "traffic-sources",
    label: "Traffic Sources",
    category: "Traffic",
    seriesData: [44, 55, 13, 33],
    categories: ["Desktop", "Mobile", "Tablet", "Other"],
  },
  {
    id: "traffic-daily",
    label: "Daily Visitors",
    category: "Traffic",
    seriesData: [
      { name: "Visitors", data: [310, 400, 280, 510, 420, 1090, 1000] },
    ],
    categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  // Users data
  {
    id: "users-growth",
    label: "User Growth",
    category: "Users",
    seriesData: [
      { name: "New Users", data: [120, 150, 170, 190, 220, 250, 300, 340, 380] },
      { name: "Active Users", data: [400, 430, 448, 470, 540, 580, 690, 1100, 1200] },
    ],
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
  },
  {
    id: "users-demographics",
    label: "User Demographics",
    category: "Users",
    seriesData: [25, 35, 20, 15, 5],
    categories: ["18-24", "25-34", "35-44", "45-54", "55+"],
  },
  // Performance
  {
    id: "perf-cpu",
    label: "CPU Usage",
    category: "Performance",
    seriesData: [
      { name: "CPU %", data: [21, 35, 75, 51, 49, 62, 69, 91, 48] },
    ],
    categories: ["00:00", "03:00", "06:00", "09:00", "12:00", "15:00", "18:00", "21:00", "24:00"],
  },
  {
    id: "perf-memory",
    label: "Memory Usage",
    category: "Performance",
    seriesData: [76],
    categories: ["Memory"],
  },
  {
    id: "perf-response",
    label: "API Response Time",
    category: "Performance",
    seriesData: [
      { name: "Response (ms)", data: [45, 52, 38, 24, 33, 26, 21, 20, 26, 19, 16, 22] },
    ],
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  },
  // Financial
  {
    id: "finance-quarterly",
    label: "Quarterly Results",
    category: "Financial",
    seriesData: [
      { name: "Income", data: [23, 11, 22, 27] },
      { name: "Expenses", data: [44, 55, 41, 67] },
      { name: "Net", data: [30, 25, 36, 30] },
    ],
    categories: ["Q1", "Q2", "Q3", "Q4"],
  },
];

export function getDataSource(id?: string): DataSource | undefined {
  return DATA_SOURCES.find((ds) => ds.id === id);
}

export function getDataSourcesByCategory(): Record<string, DataSource[]> {
  return DATA_SOURCES.reduce((acc, ds) => {
    if (!acc[ds.category]) acc[ds.category] = [];
    acc[ds.category].push(ds);
    return acc;
  }, {} as Record<string, DataSource[]>);
}
