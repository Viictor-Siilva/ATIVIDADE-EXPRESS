module.exports = (req, res, next) => {
  const { nome, periodo } = req.query;

  if (!nome || !periodo) {
    return res.status(400).send(`
      <h1>Erro ao acessar informações do curso</h1>
      <p>Nome e período são obrigatórios!</p>
      <a href="/">Voltar</a>
    `);
  }

  next();
};
