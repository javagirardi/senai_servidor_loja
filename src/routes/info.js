const express = require("express");
const db = require("../db");

const router = express.Router();

// GET /api/info - retorna estatísticas da plataforma
router.get("/", (req, res) => {
  db.get("SELECT COUNT(*) as total FROM pets", (err, row) => {
    if (err) {
      return res.status(500).json({ error: "Erro ao buscar informações" });
    }

    db.get(
      "SELECT COUNT(*) as totalAdocoes FROM adoptions",
      (err2, adocoes) => {
        const disponiveis = row ? row.total : 0;
        const totalAdocoes = adocoes ? adocoes.totalAdocoes : 0;

        res.json({
          familias_felizes: 223 + totalAdocoes,
          parceiros: 25,
          adotados: 2730 + totalAdocoes,
          disponiveis: disponiveis,
        });
      },
    );
  });
});

module.exports = router;
