import { useEffect, useRef, useState } from "react";
import type { VentaResumida } from "../../../types";
import ModalDetalleVenta from "./ModalDetalleVenta";
import "./HistorialSidebar.css";

const HistorialSidebar: React.FC<{ darkMode: boolean }> = ({ darkMode }) => {
  const [ventaSeleccionada, setVentaSeleccionada] =
    useState<VentaResumida | null>(null);
  const [historial, setHistorial] = useState<VentaResumida[]>([]);
  console.log(ventaSeleccionada);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const historialInvertido = historial.slice().reverse();
  const idMasReciente = historialInvertido[historialInvertido.length - 1]?.id;

  useEffect(() => {
    const fetchHistorial = async () => {
      try {
        const response = await fetch("http://localhost:3001/api/historial");
        const data = await response.json();
        setHistorial(data);
      } catch (error) {
        console.error("Error al obtener el historial:", error);
      }
    };

    fetchHistorial();
  }, []);

  useEffect(() => {
    const sidebar = sidebarRef.current;

    const handleShown = () => {
      const container = scrollContainerRef.current;
      if (container) {
        container.scrollLeft = container.scrollWidth;
      }
    };

    if (sidebar) {
      sidebar.addEventListener("shown.bs.offcanvas", handleShown);
    }

    return () => {
      if (sidebar) {
        sidebar.removeEventListener("shown.bs.offcanvas", handleShown);
      }
    };
  }, []);

  return (
    <>
      <div
        ref={sidebarRef}
        className="offcanvas offcanvas-bottom historial-sidebar"
        tabIndex={-1}
        id="sidebarHistorial"
        aria-labelledby="sidebarHistorialLabel"
        style={{ height: "50vh" }}
      >
        <div className="offcanvas-header">
          <h5 id="sidebarHistorialLabel">Historial de Ventas</h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Cerrar"
          />
        </div>

        <div className={`offcanvas-body ${darkMode ? "dark-mode" : ""}`}>
          {historial.length === 0 ? (
            <p>Aún no hay ventas registradas.</p>
          ) : (
            <div
              ref={scrollContainerRef}
              className="d-flex gap-3 overflow-x-auto pb-3 px-2"
              style={{
                scrollBehavior: "smooth",
                whiteSpace: "nowrap",
              }}
            >
              {historialInvertido.map((venta) => (
                <div
                  key={venta.id}
                  className={`card shadow-sm flex-shrink-0 position-relative ${
                    darkMode ? "dark-mode" : ""
                  }`}
                  role="button"
                  onClick={() => setVentaSeleccionada(venta)}
                >
                  <div className="card-body d-flex flex-column justify-content-between">
                    <div>
                      <p>
                        NETO:{" "}
                        {new Intl.NumberFormat("es-CL", {
                          style: "currency",
                          currency: "CLP",
                        }).format(venta.total * 0.81)}
                      </p>
                      <p>
                        TOTAL:{" "}
                        {new Intl.NumberFormat("es-CL", {
                          style: "currency",
                          currency: "CLP",
                        }).format(venta.total)}
                      </p>
                      <p>
                        {venta.productos.length} producto
                        {venta.productos.length !== 1 && "s"}
                      </p>
                    </div>
                  </div>

                  {venta.id === idMasReciente && (
                    <span
                      className="badge bg-success position-absolute top-0 end-0 m-2"
                      style={{ fontSize: "0.75rem" }}
                    >
                      Más reciente
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {ventaSeleccionada && (
        <ModalDetalleVenta
          venta={ventaSeleccionada}
          onHide={() => setVentaSeleccionada(null)}
          darkMode={darkMode}
        />
      )}
    </>
  );
};

export default HistorialSidebar;
