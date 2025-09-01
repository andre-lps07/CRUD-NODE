const form = document.getElementById("jogadorForm");
const lista = document.getElementById("lista");
const btnSalvar = document.getElementById("btnSalvar");

function carregarJogadores() {
  fetch("/api/jogadores")
    .then(res => res.json())
    .then(dados => {
      localStorage.setItem("jogadores", JSON.stringify(dados));
      renderLista(dados);
    });
}

function renderLista(dados) {
  lista.innerHTML = "";
  dados.forEach(j => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${j.nome}</td>
      <td>${j.posicao}</td>
      <td>${j.time}</td>
      <td>${j.nacionalidade}</td>
      <td>${j.numero}</td>
      <td>
        <button class="btn btn-sm btn-warning me-2" onclick="editarJogador(${j.id})">Editar</button>
        <button class="btn btn-sm btn-danger" onclick="removerJogador(${j.id})">Remover</button>
      </td>
    `;
    lista.appendChild(tr);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const jogador = {
    nome: document.getElementById("nome").value,
    posicao: document.getElementById("posicao").value,
    time: document.getElementById("time").value,
    nacionalidade: document.getElementById("nacionalidade").value,
    numero: document.getElementById("numero").value
  };

  const id = document.getElementById("id").value;

  if (id) {
    // Editar
    await fetch(`/api/jogadores/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(jogador)
    });
  } else {
    // Inserir
    await fetch("/api/jogadores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(jogador)
    });
  }

  form.reset();
  document.getElementById("id").value = "";
  btnSalvar.textContent = "Salvar";
  carregarJogadores();
});

function editarJogador(id) {
  fetch(`/api/jogadores`)
    .then(res => res.json())
    .then(dados => {
      const jogador = dados.find(j => j.id == id);
      if (!jogador) return;

      document.getElementById("id").value = jogador.id;
      document.getElementById("nome").value = jogador.nome;
      document.getElementById("posicao").value = jogador.posicao;
      document.getElementById("time").value = jogador.time;
      document.getElementById("nacionalidade").value = jogador.nacionalidade;
      document.getElementById("numero").value = jogador.numero;

      btnSalvar.textContent = "Atualizar";
    });
}

function removerJogador(id) {
  if (confirm("Tem certeza que deseja remover este jogador?")) {
    fetch(`/api/jogadores/${id}`, { method: "DELETE" })
      .then(() => carregarJogadores());
  }
}

carregarJogadores();
