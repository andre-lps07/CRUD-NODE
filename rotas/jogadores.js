const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

const filePath = path.join(__dirname, "../dados/jogadores.json");

// Funções auxiliares
function getJogadores() {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]");
  }
  return JSON.parse(fs.readFileSync(filePath));
}

function saveJogadores(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// GET - listar
router.get("/", (req, res) => {
  res.json(getJogadores());
});

// POST - inserir
router.post("/", (req, res) => {
  const { nome, posicao, time, nacionalidade, numero } = req.body;
  const jogadores = getJogadores();

  const novo = { id: Date.now(), nome, posicao, time, nacionalidade, numero };
  jogadores.push(novo);
  saveJogadores(jogadores);

  res.status(201).json(novo);
});

// PUT - editar
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const jogadores = getJogadores();
  const index = jogadores.findIndex(j => j.id == id);

  if (index < 0) return res.status(404).json({ msg: "Jogador não encontrado" });

  jogadores[index] = { ...jogadores[index], ...req.body };
  saveJogadores(jogadores);

  res.json(jogadores[index]);
});

// DELETE - remover
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  let jogadores = getJogadores();

  jogadores = jogadores.filter(j => j.id != id);
  saveJogadores(jogadores);

  res.json({ msg: "Jogador removido com sucesso" });
});

module.exports = router;
