module.exports = (req, res, next) => {
  const { nome, email, idade } = req.body;
  let erros = [];

  if (!nome || nome.trim() === "") {
    erros.push("Nome é obrigatório.");
  }
  if (!email || !email.includes("@")) {
    erros.push("Email inválido.");
  }
  if (!idade || isNaN(idade) || idade <= 0) {
    erros.push("Idade deve ser um número positivo.");
  }

  if (erros.length > 0) {
    return res.status(400).send(`
      <h1>Erros no cadastro do perfil</h1>
      <ul>${erros.map(e => `<li>${e}</li>`).join("")}</ul>
      <a href="/">Voltar</a>
    `);
  }

  next();
};
