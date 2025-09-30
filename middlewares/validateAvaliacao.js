module.exports = (req, res, next) => {
  const { nota } = req.body;

  if (!nota || isNaN(nota) || nota < 0 || nota > 100) {
    return res.status(400).send(`
      <h1>Erro na avaliação</h1>
      <p>A nota deve ser um número entre 0 e 100.</p>
      <a href="/">Voltar</a>
    `);
  }

  next();
};
