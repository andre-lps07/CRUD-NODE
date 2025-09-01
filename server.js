const express = require("express");
const path = require("path");
const jogadoresRoutes = require("./rotas/jogadores");
const logger = require("./middleware/logger");

const app = express();
app.use(express.json());
app.use(logger);

// Public
app.use(express.static(path.join(__dirname, "public")));

// Rotas da API
app.use("/api/jogadores", jogadoresRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
