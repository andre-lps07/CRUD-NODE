document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("playerForm");
  const tableBody = document.getElementById("playerTableBody");
  let editingIndex = null;

  function getPlayers() {
    return JSON.parse(localStorage.getItem("players")) || [];
  }

  function savePlayers(players) {
    localStorage.setItem("players", JSON.stringify(players));
  }

  function renderPlayers() {
    tableBody.innerHTML = "";
    getPlayers().forEach((player, index) => {
      const row = `
        <tr>
          <td>${player.nome}</td>
          <td>${player.time}</td>
          <td>${player.idade}</td>
          <td>${player.posicao}</td>
          <td>${player.numero}</td>
          <td>
            <button class="btn btn-warning btn-sm me-2" onclick="editPlayer(${index})">Editar</button>
            <button class="btn btn-danger btn-sm" onclick="deletePlayer(${index})">Excluir</button>
          </td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const player = {
      nome: document.getElementById("nome").value,
      time: document.getElementById("time").value,
      idade: document.getElementById("idade").value,
      posicao: document.getElementById("posicao").value,
      numero: document.getElementById("numero").value
    };

    let players = getPlayers();

    if (editingIndex !== null) {
      players[editingIndex] = player;
      editingIndex = null;
    } else {
      players.push(player);
    }

    savePlayers(players);
    renderPlayers();
    form.reset();
  });

  window.editPlayer = (index) => {
    const player = getPlayers()[index];
    document.getElementById("nome").value = player.nome;
    document.getElementById("time").value = player.time;
    document.getElementById("idade").value = player.idade;
    document.getElementById("posicao").value = player.posicao;
    document.getElementById("numero").value = player.numero;
    editingIndex = index;
  };

  window.deletePlayer = (index) => {
    let players = getPlayers();
    players.splice(index, 1);
    savePlayers(players);
    renderPlayers();
  };

  renderPlayers();
});
