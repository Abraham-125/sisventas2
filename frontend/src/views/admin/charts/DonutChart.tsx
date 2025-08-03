import { useEffect, useState } from "react";
import { Doughnut } from "react-chartjs-2";

const DonutChart = ({ token }: { token: string | null }) => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("http://localhost:3001/api/ventas/por-cajero", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await res.json();

      const chartData = {
        labels: result.map((v: any) => v.nombre),
        datasets: [
          {
            label: "Ventas por cajero",
            data: result.map((v: any) => v.total),
            backgroundColor: ["#FF9F40", "#9966FF", "#FF6384", "#36A2EB"],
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
  };

  return data ? <Doughnut data={data} options={options} /> : <p>Cargando...</p>;
};

export default DonutChart;
