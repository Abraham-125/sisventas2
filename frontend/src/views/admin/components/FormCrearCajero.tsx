import React from "react";

interface Props {
  token: string | null;
  onSuccess: (message: string) => void;
}

const FormCrearCajero: React.FC<Props> = ({ token, onSuccess }) => {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const nombre = (form.nombre as any).value;
    const apellido = (form.apellido as any).value;
    const email = (form.email as any).value;
    const password = (form.password as any).value;

    const res = await fetch("http://localhost:3001/api/cajeros/crear", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ nombre, apellido, email, password }),
    });

    const data = await res.json();
    onSuccess(data.mensaje || data.error || "Respuesta desconocida");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        className="form-control mb-2"
        name="nombre"
        placeholder="Nombre"
        required
      />
      <input
        className="form-control mb-2"
        name="apellido"
        placeholder="Apellido"
        required
      />
      <input
        className="form-control mb-2"
        name="email"
        type="email"
        placeholder="Email"
        required
      />
      <input
        className="form-control mb-2"
        name="password"
        type="password"
        placeholder="Contraseña"
        required
      />
      <button type="submit" className="btn btn-primary w-100">
        Crear Cajero
      </button>
    </form>
  );
};

export default FormCrearCajero;
