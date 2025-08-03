import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";

const BarChart = ({ token }: { token: string | null }) => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("http://localhost:3001/api/ventas/por-dia", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await res.json();

      const chartData = {
        labels: result.map((v: any) => v.dia),
        datasets: [
          {
            label: "Total diario ($)",
            data: result.map((v: any) => v.total),
            backgroundColor: ["#0aaf62ff", "#2dee8dff"],
          },
        ],
      };

      setData(chartData);
    };

    fetchData();
  }, [token]);

  const options = {
    plugins: {
      legend: {
        labels: { color: "#000", font: { weight: 700, size: 14 } },
      },
    },
    scales: {
      x: { ticks: { color: "#000", font: { weight: 700, size: 14 } } },
      y: { ticks: { color: "#000", font: { weight: 700, size: 14 } } },
    },
  };

  return data ? <Bar data={data} options={options} /> : <p>Cargando...</p>;
};

export default BarChart;
