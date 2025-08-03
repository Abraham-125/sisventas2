const express = require("express");
const router = express.Router();
const db = require("../db");

// Obtener historial de ventas
router.get("/", (req, res) => {
  const sql = `
    SELECT 
  b.id AS id_boleta,
  b.fecha,
  b.hora,
  b.tipo_pago,
  b.tipo_retiro,
  b.total,
  b.comentario,
  u.nombre AS vendedor,
  u.apellido AS apellido,
  GROUP_CONCAT(p.nombre SEPARATOR '||') AS productos_nombres,
  GROUP_CONCAT(p.precio SEPARATOR '||') AS productos_precios
FROM boleta b
JOIN usuario u ON b.id_usuario = u.id
LEFT JOIN detalle_boleta db ON db.id_boleta = b.id
LEFT JOIN producto p ON db.id_producto = p.id
GROUP BY b.id
ORDER BY b.fecha DESC, b.hora DESC;

  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error al obtener historial:", err);
      return res.status(500).json({ error: "Error al obtener historial" });
    }

    const ventas = results.map((row) => {
      const nombres = row.productos_nombres
        ? row.productos_nombres.split("||")
        : [];
      const precios = row.productos_precios
        ? row.productos_precios.split("||")
        : [];

      return {
        id: row.id_boleta,
        hora: row.hora,
        tipo: row.tipo_retiro,
        metodoPago: row.tipo_pago,
        total: parseFloat(row.total),
        vendedor: `${row.vendedor} ${row.apellido}`,
        productos: nombres.map((nombre, i) => ({
          nombre,
          precio: parseFloat(precios[i]),
        })),
        comentario: row.comentario,
      };
    });

    res.json(ventas);
  });
});

module.exports = router;
