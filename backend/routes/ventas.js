const express = require("express");
const router = express.Router();
const db = require("../db");
const verificarToken = require("../middleware/auth");

// ✅ Ventas por día
router.get("/por-dia", verificarToken, (req, res) => {
  const sql = `
    SELECT DATE(fecha) AS dia, SUM(total) AS total
    FROM ventas
    GROUP BY DATE(fecha)
    ORDER BY dia DESC
    LIMIT 7;
  `;
  db.query(sql, (err, results) => {
    if (err)
      return res
        .status(500)
        .json({ error: "Error al obtener datos de ventas" });
    res.json(results.reverse());
  });
});

// ✅ Ventas por categoría
router.get("/por-categoria", verificarToken, (req, res) => {
  const sql = `
    SELECT categoria, SUM(total) AS total
    FROM ventas
    GROUP BY categoria;
  `;
  db.query(sql, (err, results) => {
    if (err)
      return res.status(500).json({ error: "Error al obtener categorías" });
    res.json(results);
  });
});

// ✅ Ventas por semana
router.get("/por-semana", verificarToken, (req, res) => {
  const sql = `
    SELECT WEEK(fecha) AS semana, SUM(total) AS total
    FROM ventas
    WHERE fecha >= DATE_SUB(NOW(), INTERVAL 8 WEEK)
    GROUP BY WEEK(fecha)
    ORDER BY semana ASC;
  `;
  db.query(sql, (err, results) => {
    if (err)
      return res
        .status(500)
        .json({ error: "Error al obtener ventas semanales" });
    res.json(results);
  });
});

// ✅ Ventas por cajero
router.get("/por-cajero", verificarToken, (req, res) => {
  const sql = `
    SELECT c.nombre, SUM(v.total) AS total
    FROM ventas v
    JOIN cajeros c ON v.cajero_id = c.id
    GROUP BY c.id;
  `;
  db.query(sql, (err, results) => {
    if (err)
      return res
        .status(500)
        .json({ error: "Error al obtener ventas por cajero" });
    res.json(results);
  });
});

module.exports = router;
