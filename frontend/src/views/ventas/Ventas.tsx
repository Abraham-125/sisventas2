// Ventas.tsx
import { useState, useEffect, useRef } from "react";
import "./Ventas.css";

import Navbar from "./components/Navbar";
import Menu from "./components/Menu";
import BoletaSidebar from "./components/BoletaSidebar";
import BotonHistorial from "./components/BotonHistorial";
import HistorialSidebar from "./components/HistorialSidebar";
import Offcanvas from "bootstrap/js/dist/offcanvas";
import ToastManager, { type ToastHandle } from "./components/ToastManager";
import { motion, AnimatePresence } from "framer-motion";

import type { Producto, VentaResumida } from "../../types";
import BotonBoleta from "./components/BotonBoleta";
import BotonModoOscuro from "../shared/BotonModoOscuro";

/* --- constantes de negocio --- */
const CATEGORIAS = ["Sushi", "Sandwich", "Casera"] as const;
type Categoria = (typeof CATEGORIAS)[number];

const API_URL = "http://localhost:3001/api/productos";

type MenuData = {
  [subCategoria: string]: Producto[];
};

type SubCategoria = string; // tipo flexible para las claves del menú

function Ventas() {
  /* ---------- estados ---------- */
  const [categoria, setCategoria] = useState<Categoria>("Sushi");
  const [subCategoria, setSubCategoria] = useState<SubCategoria>("");
  const [menu, setMenu] = useState<MenuData>({});
  const [carrito, setCarrito] = useState<Producto[]>([]);
  const [historial, setHistorial] = useState<VentaResumida[]>([]);

  /* ---------- refs ---------- */
  const carritoRef = useRef<HTMLDivElement | null>(null);
  const toastRef = useRef<ToastHandle>(null);

  /* ---------- control de animación ---------- */

  // Dirección: 1 si se mueve a la derecha, -1 si a la izquierda
  // El estado 'direction' ya está definido con useState y actualizado en el efecto.

  /* ---------- efectos ---------- */

  const handleEliminarProducto = (producto: Producto) => {
    setCarrito((prev) => {
      const index = prev.findIndex((p) => p.nombre === producto.nombre);
      if (index !== -1) {
        const copia = [...prev];
        copia.splice(index, 1); // elimina solo uno
        return copia;
      }
      return prev;
    });
  };

  // Carga historial simulado al montar
  // Al declarar el estado, intenta cargarlo desde localStorage
  const [darkMode, setDarkMode] = useState(() => {
    const valorGuardado = localStorage.getItem("modoOscuro");
    return valorGuardado === "true";
  });
  // Modo oscuro
  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("modoOscuro", String(darkMode));
  }, [darkMode]);

  // Carga menú cuando cambia categoría
  useEffect(() => {
    fetch(`${API_URL}?categoria=${categoria}`)
      .then((r) => {
        if (!r.ok) throw new Error("Error cargando productos");
        return r.json();
      })
      .then((data: MenuData) => {
        setMenu(data);
        setSubCategoria(Object.keys(data)[0] || "");
      })
      .catch((error) => {
        console.error(error);
        setMenu({});
        setSubCategoria("");
      });
  }, [categoria]);

  /* ---------- handlers ---------- */
  const agregarAlCarrito = (item: Producto) => {
    setCarrito((prev) => [...prev, item]);
    toastRef.current?.addToast("Se ha agregado a la boleta");
  };

  const cerrarVenta = ({
    comentario,
    medioPago,
    tipoEntrega,
  }: {
    comentario: string;
    medioPago: string;
    tipoEntrega: string;
  }) => {
    const total = carrito.reduce((sum, p) => sum + p.precio, 0);
    if (!total) return; // no cerrar si carrito vacío

    const nuevaVenta: VentaResumida = {
      id: Date.now(),
      hora: new Date().toLocaleTimeString("es-CL", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      vendedor: "Abraham",
      total,
      tipo: tipoEntrega, // Aquí usas el tipo de entrega seleccionado
      metodoPago: medioPago,
      productos: carrito,
      comentario: comentario,
    };
    setHistorial((prev) => [nuevaVenta, ...prev]);
    setCarrito([]);
  };

  const abrirHistorial = () => {
    const el = document.getElementById("sidebarHistorial");
    if (el) new Offcanvas(el).show();
  };

  /* ---------- render ---------- */
  return (
    <>
      <Navbar
        categoriaActual={categoria}
        onCambiarCategoria={(cat) => setCategoria(cat as Categoria)}
        onAbrirBoleta={() => carritoRef.current?.classList.add("show")}
      />

      <div className="container-fluid">
        <div className="row">
          <div className="col-2"></div>

          <div className="col-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={categoria}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15, ease: "linear" }}
                style={{ width: "100%" }}
              >
                <Menu
                  menu={menu}
                  titulo={categoria}
                  subCategoria={subCategoria}
                  setSubCategoria={setSubCategoria}
                  agregarAlCarrito={agregarAlCarrito}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="col-2"></div>
        </div>

        {/* Botón modo oscuro */}
        <BotonModoOscuro darkMode={darkMode} setDarkMode={setDarkMode} />

        {/* Sidebar Carrito */}
        {/* Logo flotante */}
        <img
          className="logo-flotante"
          src="../src/assets/img/logo_1.webp"
          alt="Logo"
        />

        {/* Botón pestaña Historial */}
        <BotonHistorial onClick={abrirHistorial} />
        <BotonBoleta />

        {/* Sidebar Historial */}
        <HistorialSidebar darkMode={darkMode} />

        {/* Sidebar Carrito */}
        <BoletaSidebar
          carrito={carrito}
          onCerrarVenta={cerrarVenta}
          onEliminarProducto={handleEliminarProducto}
          darkMode={darkMode}
        />

        {/* Toast Manager */}
        <ToastManager ref={toastRef} />
      </div>
    </>
  );
}

export default Ventas;
