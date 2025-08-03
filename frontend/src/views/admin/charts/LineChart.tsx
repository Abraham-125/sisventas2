import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";

const LineChart = ({ token }: { token: string | null }) => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("http://localhost:3001/api/ventas/por-semana", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await res.json();

      const chartData = {
        labels: result.map((v: any) => `Semana ${v.semana}`),
        datasets: [
          {
            label: "Ingresos semanales",
            data: result.map((v: any) => v.total),
            fill: false,
            borderColor: "rgba(54, 162, 235, 0.8)",
            tension: 0.3,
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
        labels: {
          color: "#000",
          font: { weight: 700, size: 14 },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#000",
          font: { weight: 700, size: 14 },
        },
      },
      y: {
        ticks: {
          color: "#000",
          font: { weight: 700, size: 14 },
        },
      },
    },
  };

  return data ? <Line data={data} options={options} /> : <p>Cargando...</p>;
};

export default LineChart;
