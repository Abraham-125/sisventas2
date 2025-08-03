import React from "react";

interface Props {
  currentVista: string;
  setVista: (vista: string) => void;
}

const VistaSelector: React.FC<Props> = ({ currentVista, setVista }) => {
  const botones = [
    { key: "barra", label: "Barras" },
    { key: "torta", label: "Torta" },
    { key: "linea", label: "Línea" },
    { key: "dona", label: "Doughnut" },
    { key: "crear", label: "Crear Cajero" },
    { key: "impresoras", label: "Configuracion de impresoras" },
  ];

  return (
    <>
      {botones.map(({ key, label }) => (
        <button
          key={key}
          className={`nav-link btn btn-link text-white ${
            currentVista === key ? "active" : ""
          }`}
          onClick={() => setVista(key)}
        >
          {label}
        </button>
      ))}
    </>
  );
};

export default VistaSelector;
