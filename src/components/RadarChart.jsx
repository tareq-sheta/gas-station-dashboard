import React from "react";
import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

// Register ChartJS components
ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);
const RadarChart = () => {
  const data = {
    labels: [
      "24:00",
      "02:00",
      "04:00",
      "06:00",
      "08:00",
      "10:00",
      "12:00",
      "14:00",
      "16:00",
      "18:00",
      "20:00",
      "22:00",
    ],
    datasets: [
      {
        label: "Station 1",
        data: [90, 75, 85, 60, 70, 80, 90, 75, 85, 60, 70, 80],
        pointRadius: 0,
        backgroundColor: "rgba(0, 154, 207, 0.2)",
        borderColor: "rgba(0, 154, 207, 1)",
        borderWidth: 1,

        // pointBackgroundColor: "rgba(54, 162, 235, 1)",
        tension: 0.3, // Curve tension (0 = straight, 1 = most curved)
      },
      {
        label: "Station 2",
        data: [70, 85, 75, 90, 60, 65, 70, 85, 75, 90, 60, 65],
        pointRadius: 0,
        backgroundColor: "rgba(0, 203, 192, 0.2)",
        borderColor: "rgba(0, 203, 192,1)",
        borderWidth: 1,
        // pointBackgroundColor: "rgba(255, 99, 132, 1)",
        tension: 0.3, // Different tension for this dataset
      },
    ],
  };

  // Chart options
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
      },
      title: {
        display: true,
        text: "Player Skills Comparison",
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.dataset.label}: ${context.raw}%`,
        },
      },
    },
    scales: {
      r: {
        angleLines: {
          display: true,
          color: "rgba(200, 200, 200, 0.3)",
        },
        suggestedMin: 0,
        suggestedMax: 100,
        ticks: {
          stepSize: 20,
          backdropColor: "rgba(0, 0, 0, 0)",
        },
        pointLabels: {
          font: {
            size: 12,
          },
        },
      },
    },
    elements: {
      line: {
        tension: 0.1, // Default tension for all datasets (can be overridden per dataset)
      },
    },
  };

  return <Radar data={data} options={options} />;
};

export default RadarChart;
