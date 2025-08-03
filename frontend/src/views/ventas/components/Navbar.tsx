import React from "react";
import "./Navbar.css";

type Props = {
  categoriaActual: string;
  onCambiarCategoria: (cat: string) => void;
  onAbrirBoleta: () => void;
};

const CATEGORIAS = ["Sushi", "Sandwich", "Casera"];

const Navbar: React.FC<Props> = ({ categoriaActual, onCambiarCategoria }) => {
  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");
  const capitalizar = (texto: string) =>
    texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();

  const nombreCompleto = `${capitalizar(usuario.nombre || "")} ${capitalizar(
    usuario.apellido || ""
  )}`;

  return (
    <div className="container-fluid">
      <div className="row navbar">
        <div className="col-3 d-flex justify-content-start">
          <i className="bi bi-person-circle"></i>
          <h4 className="sesion">{nombreCompleto}</h4>
        </div>

        <div className="col-6 d-flex justify-content-center gap-4">
          {CATEGORIAS.map((cat) => (
            <button
              key={cat}
              className={`btn btn-nav${
                cat === categoriaActual ? "active" : ""
              }`}
              onClick={() => onCambiarCategoria(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="col-3 d-flex justify-content-end">
          <button
            className="btn btn-cerrar-sesion"
            onClick={() => {
              localStorage.clear();
              window.location.href = "/";
            }}
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
