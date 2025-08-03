import { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";

const PieChart = ({ token }: { token: string | null }) => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(
        "http://localhost:3001/api/ventas/por-categoria",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const result = await res.json();

      const chartData = {
        labels: result.map((v: any) => v.categoria),
        datasets: [
          {
            label: "Ventas por categoría",
            data: result.map((v: any) => v.total),
            backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0"],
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

  return data ? <Pie data={data} options={options} /> : <p>Cargando...</p>;
};

export default PieChart;
