import React, { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

const ColumnGraph = () => {
  const [activeTab, setActiveTab] = useState("SALES");

  // Sample data for the chart
  const data = [
    {
      name: "Station Name\nDummy 1",
      sales: 250,
      transaction: 5000,
      value: 450,
      compression: 95,
    },
    {
      name: "Station Name\nDummy 2",
      sales: 130,
      transaction: 4200,
      value: 300,
      compression: 88,
    },
    {
      name: "Station Name\nDummy 3",
      sales: 190,
      transaction: 4800,
      value: 520,
      compression: 92,
    },
    {
      name: "Station Name\nDummy 4",
      sales: 220,
      transaction: 5100,
      value: 580,
      compression: 97,
    },
    {
      name: "Station Name\nDummy 5",
      sales: 130,
      transaction: 4600,
      value: 320,
      compression: 90,
    },
  ];

  const tabs = ["SALES", "TRANSACTION", "VALUE", "COMPRESSION"];

  // Chart.js data configuration
  const chartData = {
    labels: data.map((d) => d.name.split("\n")),
    datasets: [
      {
        label: activeTab,
        data: data.map((d) => d[activeTab.toLowerCase()]),
        backgroundColor: "#FF7A59",
        barThickness: 20,
        borderRadius: { topLeft: 2, topRight: 2 },
      },
    ],
  };

  // Chart.js options configuration
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "rgba(51, 65, 85, 0.9)",
        titleFont: { size: 13 },
        bodyFont: { size: 13 },
        padding: 10,
        cornerRadius: 4,
        displayColors: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
          drawBorder: true,
          borderColor: "#E2E8F0",
        },
        ticks: {
          color: "#64748B",
          font: { size: 12 },
          padding: 8,
        },
      },
      y: {
        min: 50,
        max: 350,
        border: { display: false },
        grid: {
          color: "#E2E8F0",
          borderDash: [3, 3],
          drawBorder: false,
        },
        ticks: {
          stepSize: 50,
          color: "#64748B",
          font: { size: 12 },
          padding: 12,
        },
      },
    },
  };

  return (
    <div className="w-[1050px] h-[449px] bg-white rounded-[20px] border border-gray-100 p-8 flex flex-col justify-between">
      {/* Header Section with Title and Tabs */}
      <div className="flex items-center justify-between border-b border-gray-100 mb-6">
        <h2 className="text-[#334155] text-base font-bold tracking-wide uppercase pb-4">
          COLUMN GRAPH
        </h2>
        <div className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`pb-4 text-sm font-bold tracking-wide uppercase relative transition-colors
                  ${
                    activeTab === tab
                      ? "text-[#FF7A59]"
                      : "text-[#64748B] hover:text-[#334155]"
                  }
                `}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 w-full h-1 bg-[#FF7A59] rounded-t-full"></span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Section - Height fits dynamically inside the 405px box */}
      <div className="w-full flex-1 min-h-0">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
};

export default ColumnGraph;
