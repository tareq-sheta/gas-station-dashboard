# Gas Station Dashboard

A responsive React dashboard built with Vite, Tailwind CSS, and Chart.js. This project visualizes station performance across sales, fuel statistics, and trend data using reusable components and clean UI layout.

## Key Features

- Dashboard view for gas station sales and operational data
- Interactive charts and cards for trends, revenue, and key metrics
- Date filtering and customizable reporting controls
- Modular component structure for easy updates and expansion
- Built with React, Vite, Tailwind CSS, and Chart.js

## Project Structure

- `src/App.jsx` - Main application shell and layout
- `src/components/` - Reusable UI components for charts, cards, filters, and lists
- `src/components/StationSalesCard.jsx` - Station sales summary cards
- `src/components/RadarChart.jsx` - Radar-style trend visualization
- `src/components/ColumnGraph.jsx` - Column chart component for comparisons
- `src/components/DateFilter.jsx` / `DateStartEnd.jsx` - Date range controls
- `src/components/SideBar.jsx` / `RightSide.jsx` - Dashboard navigation and sidebar panels

## Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open the displayed local URL to view the dashboard in the browser.

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Dependencies

- `react`
- `react-dom`
- `vite`
- `tailwindcss`
- `@tailwindcss/vite`
- `chart.js`
- `react-chartjs-2`

## Notes

This repository is configured as a client-side dashboard app with ESLint support. The current setup is ideal for extending with real station data, additional KPI widgets, and live updates.
