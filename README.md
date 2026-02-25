# 📊 DynamicDash — Modern Dashboard Builder

A drag-and-drop dynamic dashboard application built with **Next.js 14**, featuring 17 chart types, customizable templates, and real-time widget configuration. Inspired by Grafana's flexibility with a modern, premium UI.

![Dashboard Preview](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?style=flat-square&logo=tailwindcss)

---

## ✨ Features

### 📈 17 Chart Types

| Category        | Charts                                           |
| --------------- | ------------------------------------------------ |
| **Basic**       | Line, Bar, Area, Pie/Donut                       |
| **Advanced**    | Radar, Scatter, Bubble, Heatmap                  |
| **Financial**   | Candlestick, Gauge (Radial Bar)                  |
| **Composite**   | Mixed (Line+Bar+Area), Stacked Bar               |
| **Specialized** | Treemap, Polar Area, Range Bar, Box Plot, Funnel |

### 🖱️ Drag & Drop Layout

- Click or drag widgets from sidebar to add
- Drag to reposition, resize from corners
- Smart row-filling placement (fills left-to-right before moving down)
- Edit Mode / Preview Mode toggle

### 🎨 Widget Configuration

- **Editable titles** — Double-click any chart title to rename
- **Data source selector** — Click ⚙️ to choose from 10 mock datasets (Sales, Traffic, Users, Performance, Financial)
- **Remove widgets** — Click ✕ to delete

### 📋 Templates

- **3 Built-in templates:** System Overview, Sales Analytics, Data Science
- **Save custom templates:** Save your current layout as a reusable template
- **Delete custom templates** with one click

### 🎨 Premium Dark UI

- Sleek dark theme with glassmorphism accents
- Subtle gradient backgrounds
- Smooth animations and transitions
- Custom scrollbars
- Responsive layout

---

## 🛠️ Tech Stack

| Technology                                                                     | Purpose                      |
| ------------------------------------------------------------------------------ | ---------------------------- |
| [Next.js 14](https://nextjs.org/)                                              | React framework (App Router) |
| [TypeScript](https://www.typescriptlang.org/)                                  | Type safety                  |
| [Tailwind CSS](https://tailwindcss.com/)                                       | Styling                      |
| [react-grid-layout v2](https://github.com/react-grid-layout/react-grid-layout) | Drag-and-drop grid           |
| [ApexCharts](https://apexcharts.com/)                                          | Chart rendering              |
| [Zustand](https://zustand-demo.pmnd.rs/)                                       | State management             |
| [Lucide React](https://lucide.dev/)                                            | Icons                        |
| [Bun](https://bun.sh/)                                                         | Package manager & runtime    |

---

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (or Node.js 18+)

### Installation

```bash
# Clone the repository
git clone https://github.com/Nakarin1997/dynamic-dashboard.git
cd dynamic-dashboard

# Install dependencies
bun install

# Start development server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
bun run build
bun run start
```

---

## 📁 Project Structure

```
dynamic-dashboard/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout (Header + Sidebar + Main)
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles & CSS variables
├── components/
│   ├── DashboardGrid.tsx   # Main grid layout with drag-drop
│   ├── WidgetRenderer.tsx  # Widget wrapper (title editing, settings, charts)
│   ├── Header.tsx          # Top bar with Edit/Preview toggle
│   ├── Sidebar.tsx         # Templates & widget palette
│   ├── ApexChart.tsx       # Dynamic ApexCharts wrapper (SSR-safe)
│   └── charts/             # 17 chart widget components
│       ├── LineChartWidget.tsx
│       ├── BarChartWidget.tsx
│       ├── AreaChartWidget.tsx
│       ├── PieChartWidget.tsx
│       ├── RadarChartWidget.tsx
│       ├── ScatterChartWidget.tsx
│       ├── BubbleChartWidget.tsx
│       ├── HeatmapChartWidget.tsx
│       ├── CandlestickChartWidget.tsx
│       ├── RadialBarChartWidget.tsx
│       ├── MixedChartWidget.tsx
│       ├── TreemapChartWidget.tsx
│       ├── PolarAreaChartWidget.tsx
│       ├── RangeBarChartWidget.tsx
│       ├── BoxPlotChartWidget.tsx
│       ├── ColumnStackedChartWidget.tsx
│       ├── FunnelChartWidget.tsx
│       └── config.ts       # Shared chart configuration
├── store/
│   └── dashboardStore.ts   # Zustand store
├── lib/
│   ├── dataSources.ts      # Mock data sources (10 datasets)
│   └── utils.ts            # Utility functions
├── types/
│   └── dashboard.ts        # TypeScript types
└── tailwind.config.ts      # Tailwind configuration
```

---

## 👤 Author

**Nakarin1997** — [GitHub](https://github.com/Nakarin1997)
