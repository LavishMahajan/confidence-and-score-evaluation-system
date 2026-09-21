// import {
//   Chart as ChartJS,
//   BarElement,
//   CategoryScale,
//   LinearScale,
//   Tooltip,
//   Legend,
// } from "chart.js";

// import { Bar } from "react-chartjs-2";

// /* 🔑 REQUIRED REGISTRATION */
// ChartJS.register(
//   BarElement,
//   CategoryScale,
//   LinearScale,
//   Tooltip,
//   Legend
// );

// export default function PerformanceChart({ analysis }) {
//   if (!analysis || Object.keys(analysis).length === 0) {
//     return <p>No performance data available.</p>;
//   }

//   const labels = Object.keys(analysis);
//   const correct = labels.map((t) => analysis[t].correct);
//   const total = labels.map((t) => analysis[t].total);

//   const data = {
//     labels,
//     datasets: [
//       {
//         label: "Correct Answers",
//         data: correct,
//         backgroundColor: "#4f46e5",
//       },
//       {
//         label: "Total Questions",
//         data: total,
//         backgroundColor: "#a5b4fc",
//       },
//     ],
//   };

//   const options = {
//     responsive: true,
//     plugins: {
//       legend: { position: "top" },
//     },
//     scales: {
//       y: {
//         beginAtZero: true,
//         ticks: { stepSize: 1 },
//       },
//     },
//   };

//   return <Bar data={data} options={options} />;
// }

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function PerformanceChart({ analysis }) {
  if (!analysis || Object.keys(analysis).length === 0) {
    return (
      <div className="flex items-center justify-center h-48 bg-slate-900/50 rounded-xl border border-dashed border-slate-700">
        <p className="text-slate-500 text-sm italic">
          No performance data available.
        </p>
      </div>
    );
  }

  const labels = Object.keys(analysis);
  const correct = labels.map((t) => analysis[t].correct);
  const total = labels.map((t) => analysis[t].total);

  const data = {
    labels,
    datasets: [
      {
        label: "Correct",
        data: correct,
        backgroundColor: "#2dd4bf", // Teal-400
        borderRadius: 6,
        hoverBackgroundColor: "#26a69a",
      },
      {
        label: "Total",
        data: total,
        backgroundColor: "rgba(51, 65, 85, 0.5)", // Slate-700 with opacity
        borderColor: "#475569",
        borderWidth: 1,
        borderRadius: 6,
        hoverBackgroundColor: "rgba(51, 65, 85, 0.8)",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#94a3b8", // Slate-400
          font: { weight: "600", family: "Inter, sans-serif" },
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      tooltip: {
        backgroundColor: "#0f172a",
        titleColor: "#2dd4bf",
        bodyColor: "#f1f5f9",
        padding: 12,
        cornerRadius: 10,
        borderColor: "#1e293b",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#64748b", font: { size: 11 } },
      },
      y: {
        beginAtZero: true,
        grid: { color: "rgba(51, 65, 85, 0.2)" },
        ticks: {
          stepSize: 1,
          color: "#64748b",
          font: { size: 11 },
        },
      },
    },
  };

  return (
    <div className="w-full h-75 bg-slate-950/30 p-4 rounded-2xl border border-slate-800/50 shadow-inner">
      <Bar data={data} options={options} />
    </div>
  );
}
