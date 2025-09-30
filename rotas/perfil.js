const express = require("express");
const router = express.Router();
const validatePerfil = require("../middlewares/validatePerfil");

router.post("/", validatePerfil, (req, res) => {
  const { nome, email, idade } = req.body;

  res.send(`
    <h1>Perfil cadastrado com sucesso!</h1>
    <p><strong>Nome:</strong> ${nome}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Idade:</strong> ${idade}</p>
    <a href="/">Voltar</a>
  `);
});

module.exports = router;
