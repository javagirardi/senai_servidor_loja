const express = require("express");
const db = require("../db");

const router = express.Router();

// POST /api/adoptions - registra uma solicitação de adoção
router.post("/", (req, res) => {
  const {
    nomeCompleto,
    telefone,
    tipoMoradia,
    condicaoImovel,
    numeroResidentes,
    motivoAdocao,
  } = req.body;

  if (!nomeCompleto || !telefone) {
    return res
      .status(400)
      .json({ error: "Nome completo e telefone são obrigatórios" });
  }

  // Gera protocolo único: PET + ano + id aleatório
  const protocolo =
    "PET" +
    new Date().getFullYear() +
    Math.random().toString(36).substr(2, 6).toUpperCase();

  db.run(
    `INSERT INTO adoptions (nomeCompleto, telefone, tipoMoradia, condicaoImovel, numeroResidentes, motivoAdocao, protocolo)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      nomeCompleto,
      telefone,
      tipoMoradia,
      condicaoImovel,
      numeroResidentes,
      motivoAdocao,
      protocolo,
    ],
    function (err) {
      if (err) {
        return res
          .status(500)
          .json({ error: "Erro ao registrar solicitação de adoção" });
      }

      res.status(201).json({
        id: this.lastID,
        protocolo: protocolo,
        message: "Solicitação de adoção registrada com sucesso!",
      });
    },
  );
});

// GET /api/adoptions - lista todas as adoções (opcional, para consulta)
router.get("/", (req, res) => {
  db.all("SELECT * FROM adoptions ORDER BY created_at DESC", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Erro ao buscar adoções" });
    }
    res.json(rows);
  });
});

module.exports = router;
