const net = require("net");

function imprimirBoleta(contenido) {
  const client = new net.Socket();

  client.connect(9100, "192.168.18.128", () => {
    console.log("📡 Enviando boleta a impresora...");

    const cutCommand = Buffer.from([0x1d, 0x56, 0x00]); // ESC/POS comando de corte

    // ✅ Enviar texto + espacio + comando de corte
    client.write(Buffer.from(contenido + "\n\n\n\n\n", "utf8"));
    client.write(cutCommand);

    client.end();
  });

  client.on("error", (err) => {
    console.error("❌ Error al imprimir:", err.message);
  });

  client.on("close", () => {
    console.log("✅ Conexión con impresora cerrada");
  });
}

module.exports = imprimirBoleta;
