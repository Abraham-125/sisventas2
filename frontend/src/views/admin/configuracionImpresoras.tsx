// ConfiguracionImpresoras.tsx
import React, { useState } from "react";
import axios from "axios";

const impresorasIniciales = [
  { nombre: "Caja", ip: "", puerto: 9100 },
  { nombre: "Cocina Sushi", ip: "", puerto: 9101 },
  { nombre: "Cocina Sandwich", ip: "", puerto: 9102 },
];

const ConfiguracionImpresoras: React.FC = () => {
  const [impresoras, setImpresoras] = useState(impresorasIniciales);
  const [mensajes, setMensajes] = useState<string[]>([]);

  const handleChange = (i: number, field: "ip" | "puerto", value: string) => {
    const nuevas = [...impresoras];
    (nuevas[i] as any)[field] = field === "puerto" ? Number(value) : value;
    setImpresoras(nuevas);
  };

  const probarImpresora = async (i: number) => {
    const { ip, puerto, nombre } = impresoras[i];
    try {
      const res = await axios.post(
        "http://localhost:3001/api/probarImpresora",
        {
          ip,
          puerto,
          tipo: nombre,
        }
      );
      setMensajes((prev) => [
        ...prev,
        `✅ ${nombre}: ${(res.data as { mensaje: string }).mensaje}`,
      ]);
    } catch (error: any) {
      const msg = error.response?.data?.mensaje || error.message;
      setMensajes((prev) => [...prev, `❌ ${nombre}: ${msg}`]);
    }
  };

  return (
    <div className="container mt-4">
      <div className="row mb-4">
        <div className="col">
          <h4>Configuración de Impresoras</h4>
        </div>
      </div>

      <div className="row">
        {impresoras.map((imp, i) => (
          <div className="col-md-4 mb-4" key={imp.nombre}>
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{imp.nombre}</h5>

                <div className="form-group mb-3">
                  <label className="form-label">IP</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ej: 192.168.1.50"
                    value={imp.ip}
                    onChange={(e) => handleChange(i, "ip", e.target.value)}
                  />
                </div>

                <div className="form-group mb-3">
                  <label className="form-label">Puerto</label>
                  <input
                    type="number"
                    className="form-control"
                    value={imp.puerto}
                    onChange={(e) => handleChange(i, "puerto", e.target.value)}
                  />
                </div>

                <button
                  className="btn btn-primary"
                  onClick={() => probarImpresora(i)}
                >
                  Probar Conexión
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row mt-4">
        <div className="col">
          <h5>Resultados</h5>
          <ul>
            {mensajes.map((msg, idx) => (
              <li key={idx}>{msg}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ConfiguracionImpresoras;
