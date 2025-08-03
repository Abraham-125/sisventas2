// components/ModalDetalleVenta.tsx
import { useEffect, useRef } from "react";
import type { VentaResumida } from "../../../types";
import "./ModalDetalleVenta.css";
// Importación correcta de Bootstrap
import Modal from "bootstrap/js/dist/modal"; // 👈 aquí está la magia

type Props = {
  venta: VentaResumida;
  onHide: () => void;
  darkMode: boolean; // ← acá la nueva prop
};

const ModalDetalleVenta: React.FC<Props> = ({ venta, onHide, darkMode }) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const modalInstanceRef = useRef<Modal | null>(null);
  const agruparProductos = (productos: typeof venta.productos) => {
    const agrupados: Record<
      string,
      { nombre: string; cantidad: number; precioUnitario: number }
    > = {};

    productos.forEach((producto) => {
      if (agrupados[producto.nombre]) {
        agrupados[producto.nombre].cantidad += 1;
      } else {
        agrupados[producto.nombre] = {
          nombre: producto.nombre,
          cantidad: 1,
          precioUnitario: producto.precio,
        };
      }
    });

    return Object.values(agrupados);
  };
  useEffect(() => {
    if (modalRef.current) {
      // Inicializar instancia
      modalInstanceRef.current = new Modal(modalRef.current, {
        backdrop: true,
        keyboard: true,
        focus: true,
      });

      // ⚠️ Esperar al siguiente ciclo de ejecución para que el DOM esté listo
      setTimeout(() => {
        modalInstanceRef.current?.show();
      }, 0);

      const handleHidden = () => {
        onHide();
      };

      modalRef.current.addEventListener("hidden.bs.modal", handleHidden);

      return () => {
        modalRef.current?.removeEventListener("hidden.bs.modal", handleHidden);
        modalInstanceRef.current?.dispose();
      };
    }
  }, []);
  useEffect(() => {
    console.log("Venta recibida:", venta);
  }, []);

  return (
    <div
      ref={modalRef}
      className="modal fade"
      id="modalDetalleVenta"
      tabIndex={-1}
      aria-labelledby="exampleModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="exampleModalLabel">
              Detalle de la venta
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className={`modal-body ${darkMode ? "dark-mode" : ""}`}>
            <ul className="list-unstyled mb-3">
              <li>
                <strong>Hora:</strong> {venta.hora}
              </li>
              <li>
                <strong>Vendedor:</strong> {venta.vendedor}
              </li>
              <li>
                <strong>Tipo:</strong> {venta.tipo}
              </li>
              <li>
                <strong>Método de pago:</strong> {venta.metodoPago}
              </li>
            </ul>
            <table className={`table table-sm ${darkMode ? "dark-mode" : ""}`}>
              <thead>
                <tr>
                  <th>Producto</th>
                  <th className="text-end">Precio</th>
                </tr>
              </thead>
              <tbody>
                {agruparProductos(venta.productos).map((p, i) => (
                  <tr key={i}>
                    <td>
                      {p.nombre}
                      {p.cantidad > 1 && ` x${p.cantidad}`}
                    </td>
                    <td className="text-end">
                      {new Intl.NumberFormat("es-CL", {
                        style: "currency",
                        currency: "CLP",
                      }).format(p.precioUnitario * p.cantidad)}
                    </td>
                    <td></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="comentario">
            {venta.comentario && (
              <div className="alert  mt-3">
                <strong>Comentario:</strong> {venta.comentario}
              </div>
            )}
          </div>

          <div className="modal-footer">
            <div className="w-100">
              <table className="table table-borderless m-0">
                <tbody>
                  <tr>
                    <th>NETO</th>
                    <td className="text-end">
                      {new Intl.NumberFormat("es-CL", {
                        style: "currency",
                        currency: "CLP",
                      }).format(venta.total * 0.81)}
                    </td>
                  </tr>
                  <tr>
                    <th>IVA (19%)</th>
                    <td className="text-end">
                      {new Intl.NumberFormat("es-CL", {
                        style: "currency",
                        currency: "CLP",
                      }).format(venta.total * 0.19)}
                    </td>
                  </tr>
                  <tr>
                    <th>TOTAL</th>
                    <td className="text-end">
                      {new Intl.NumberFormat("es-CL", {
                        style: "currency",
                        currency: "CLP",
                      }).format(venta.total)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalDetalleVenta;
