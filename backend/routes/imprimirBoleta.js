const express = require("express");
const router = express.Router();
//const imprimirBoleta = require("../imprimirBoleta"); // función de impresión
// const imprimirBoleta = require("../imprimirBoleta"); // ❌
const guardarComoArchivo = require("../utils/guardarComoArchivo"); // ✅

router.post("/", (req, res) => {
  console.log("📠 Recibida solicitud de impresión");

  const {
    carrito,
    comentario,
    medioPago,
    tipoEntrega,
    idBoleta,
    montoRecibido,
    vuelto,
  } = req.body;
  const cajero = req.body.cajero || "No identificado";

  const ahora = new Date();
  const fecha = ahora.toLocaleDateString("es-CL");
  const hora = ahora.toLocaleTimeString("es-CL", { hour12: false });

  // Agrupar productos por nombre + id
  const agrupados = {};
  carrito.forEach((producto) => {
    const clave = `${producto.id}-${producto.nombre}`;
    if (agrupados[clave]) {
      agrupados[clave].cantidad += 1;
    } else {
      agrupados[clave] = {
        id: producto.id,
        nombre: producto.nombre,
        cantidad: 1,
        precio: producto.precio,
      };
    }
  });

  const total = carrito.reduce((sum, p) => sum + Number(p.precio), 0);
  const totalIVA = total.toLocaleString("es-CL");
  const neto = (total * 0.81).toLocaleString("es-CL");
  const iva = (total * 0.19).toLocaleString("es-CL");

  // Función para capitalizar la primera letra
  const capitalizar = (texto = "") =>
    texto.charAt(0).toUpperCase() + texto.slice(1);

  let contenido = "";
  contenido += `                  WWW.YAKERO.CL\n`;
  contenido += `                 +56 2 2880 4544\n`;
  contenido += `       instagram.com/yakerosushi_delivery\n`;
  contenido += `------------------------------------------------\n`;

  contenido += `Comprobante ID: ${idBoleta || "N/D"}\n`;
  contenido += `Fecha: ${fecha}            Hora: ${hora}\n`;
  contenido += `Cajero: ${cajero}\n`;

  contenido += `------------------------------------------------\n`;

  contenido += `Producto                   Cant    Total\n`;
  contenido += `------------------------------------------------\n`;

  Object.values(agrupados).forEach((p) => {
    let nombreFormateado = capitalizar(p.nombre);
    if (nombreFormateado.length > 24) {
      nombreFormateado = nombreFormateado.slice(0, 21) + "...";
    }
    const idNombre = nombreFormateado.padEnd(24);
    const cantidad = `x${p.cantidad}`.padStart(6);
    const precioTotal = `$${(p.precio * p.cantidad).toLocaleString(
      "es-CL"
    )}`.padStart(10);

    contenido += `${idNombre}${cantidad}${precioTotal}\n`;
  });

  contenido += `------------------------------------------------\n`;

  contenido += `              NETO      : $${neto}\n`;
  contenido += `              IVA (19%) : $${iva}\n`;
  contenido += `              TOTAL     : $${totalIVA}\n`;
  contenido += `------------------------------------------------\n`;

  // Agregar monto recibido y vuelto si el medio de pago es Efectivo
  if (
    medioPago === "Efectivo" &&
    montoRecibido !== undefined &&
    vuelto !== undefined
  ) {
    contenido += `              EFECTIVO  : $${Number(
      montoRecibido
    ).toLocaleString("es-CL")}\n`;

    contenido += `              VUELTO    : $${Number(vuelto).toLocaleString(
      "es-CL"
    )}\n`;

    contenido += `------------------------------------------------\n`;
  }

  contenido += `Pago: ${medioPago}\n`;
  contenido += `Entrega: ${tipoEntrega}\n`;
  if (comentario) {
    contenido += `------------------------------------------------\n`;
    contenido += `Nota: ${comentario}\n`;
  }
  contenido += `------------------------------------------------\n`;
  contenido += `     Este comprobante no es valido como boleta.\n`;
  contenido += `                Gracias por su compra!\n`;

  //imprimirBoleta(contenido);
  guardarComoArchivo(contenido, "caja", idBoleta);

  (async () => {
    const productosSushi = carrito.filter((p) =>
      p.nombre.toLowerCase().includes("sushi")
    );
    const productosSandwich = carrito.filter((p) =>
      p.nombre.toLowerCase().includes("sandwich")
    );

    const cocinaSushi = productosSushi.length > 0;
    const cocinaSandwich = productosSandwich.length > 0;

    // Impresión para cocina de sushi
    if (cocinaSushi) {
      let cocinaContenido = `ORDEN COCINA - Sushi\nBoleta: ${idBoleta}\n\n`;

      productosSushi.forEach((p) => {
        cocinaContenido += `• ${p.nombre}\n`;
      });

      if (cocinaSandwich) {
        cocinaContenido += `\n⚠️ Esta orden depende de cocina de sandwich.\n`;
      }

      try {
        await guardarComoArchivo(contenido, "caja", idBoleta);
        console.log("✅ Impresión enviada a cocina de sushi");
      } catch (err) {
        console.error("❌ Error al imprimir en cocina sushi:", err.message);
      }
    }

    // Impresión para cocina de sandwich
    if (cocinaSandwich) {
      let cocinaContenido = `ORDEN COCINA - Sandwich\nBoleta: ${idBoleta}\n\n`;

      productosSandwich.forEach((p) => {
        cocinaContenido += `• ${p.nombre}\n`;
      });

      if (cocinaSushi) {
        cocinaContenido += `\n⚠️ Esta orden depende de cocina de sushi.\n`;
      }

      try {
        await guardarComoArchivo(cocinaContenido, "cocina_sandwich", idBoleta);
        console.log("✅ Impresión enviada a cocina de sandwich");
      } catch (err) {
        console.error("❌ Error al imprimir en cocina sandwich:", err.message);
      }
    }
  })();
  res.json({ success: true });
});

module.exports = router;
