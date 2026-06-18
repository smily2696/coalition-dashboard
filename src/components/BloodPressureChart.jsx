import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

function BloodPressureChart({ diagnosisHistory }) {
  const history = [...diagnosisHistory].reverse();

  const labels = history.map(
    (item) => `${item.month.slice(0, 3)} ${item.year}`,
  );

  const systolicData = history.map(
    (item) => item.blood_pressure.systolic.value,
  );

  const diastolicData = history.map(
    (item) => item.blood_pressure.diastolic.value,
  );

  const data = {
    labels,
    datasets: [
      {
        label: "Systolic",
        data: systolicData,
        borderColor: "#E66FD2",
        backgroundColor: "#E66FD2",
        tension: 0.4,
      },
      {
        label: "Diastolic",
        data: diastolicData,
        borderColor: "#8C6FE8",
        backgroundColor: "#8C6FE8",
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,

    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "top",
      },
    },
  };

  return (
    <div className="chart-card">
      <h2>Blood Pressure</h2>

      <div
        style={{
          height: "350px",
          width: "100%",
        }}
      >
        <Line data={data} options={options} />
      </div>
    </div>
  );
}

export default BloodPressureChart;
