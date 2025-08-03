const imprimirBoleta = require("./imprimirBoleta");

function generarYEnviarBoleta(datosVenta) {
  const contenido = `
BOLETA DE VENTA
----------------------------
Producto: ${datosVenta.producto}
Cantidad: ${datosVenta.cantidad}
Precio: $${datosVenta.precio}
----------------------------
Total: $${datosVenta.total}

Gracias por su compra.
\n\n\n
`;
  imprimirBoleta(contenido);
}
