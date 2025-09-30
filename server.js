const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const perfilRoute = require("./rotas/perfil");
const cursoRoute = require("./rotas/curso");
const avaliacaoRoute = require("./rotas/avaliacao");

app.use("/perfil", perfilRoute);
app.use("/curso", cursoRoute);
app.use("/avaliar", avaliacaoRoute);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
