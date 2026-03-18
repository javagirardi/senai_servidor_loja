const express = require("express");
const db = require("../db");

const router = express.Router();

// GET /api/pets - lista todos os pets
// GET /api/pets?tipo=cachorro - filtra por tipo
router.get("/", (req, res) => {
  const { tipo } = req.query;

  let query = "SELECT * FROM pets";
  const params = [];

  if (tipo) {
    query += " WHERE LOWER(tipo) LIKE ?";
    params.push("%" + tipo.toLowerCase() + "%");
  }

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Erro ao buscar pets" });
    }
    res.json(rows);
  });
});

module.exports = router;
