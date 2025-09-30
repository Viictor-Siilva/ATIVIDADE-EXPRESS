const express = require("express");
const router = express.Router();
const validateAvaliacao = require("../middlewares/validateAvaliacao");

router.post("/", validateAvaliacao, (req, res) => {
  const { nota } = req.body;
  const status = Number(nota) >= 60 ? "Aprovado" : "Reprovado";

  res.send(`
    <h1>Resultado da Avaliação</h1>
    <p>Nota: ${nota}</p>
    <p>Status: <strong>${status}</strong></p>
    <a href="/">Voltar</a>
  `);
});

module.exports = router;
