const net = require("net");

function iniciarSimuladorImpresora(puerto, nombre) {
  const server = net.createServer((socket) => {
    console.log(`📥 [${nombre}] Recibiendo impresión:`);

    socket.on("data", (data) => {
      console.log(`🖨️ [${nombre}]\n${data.toString()}\n${"-".repeat(40)}`);
    });

    socket.on("end", () => {
      console.log(`✅ [${nombre}] Impresión completa.\n`);
    });
  });

  server.listen(puerto, "127.0.0.1", () =>
    console.log(`🖨️ Simulador [${nombre}] escuchando en puerto ${puerto}`)
  );
}

// Simular las 3 impresoras
iniciarSimuladorImpresora(9100, "Caja");
iniciarSimuladorImpresora(9101, "Cocina Sushi");
iniciarSimuladorImpresora(9102, "Cocina Sandwich");
