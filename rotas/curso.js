const express = require("express");
const router = express.Router();
const validateCurso = require("../middlewares/validateCurso");

router.get("/", validateCurso, (req, res) => {
  const { nome, periodo } = req.query;

  res.send(`
    <h1>Informações do Curso</h1>
    <p><strong>Nome:</strong> ${nome}</p>
    <p><strong>Período:</strong> ${periodo}</p>
    <a href="/">Voltar</a>
  `);
});

module.exports = router;
