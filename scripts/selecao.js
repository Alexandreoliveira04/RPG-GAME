const STAT_MAX = { vidaMaxima: 160, ataque: 40, defesa: 20 };

function renderizarHerois() {
  const grid = document.getElementById("grid-herois");

  HEROIS.forEach(function(heroi) {
    const card = document.createElement("div");
    card.className = "heroi-card";
    card.innerHTML = `
      <div class="avatar">${heroi.emoji}</div>
      <h2>${heroi.nome}</h2>
      <p class="descricao">${heroi.descricao}</p>
      <div class="stats-selecao">
        ${criarStatLinha("❤️ HP",  heroi.vidaMaxima, STAT_MAX.vidaMaxima)}
        ${criarStatLinha("⚔️ ATK", heroi.ataque,    STAT_MAX.ataque)}
        ${criarStatLinha("🛡️ DEF", heroi.defesa,    STAT_MAX.defesa)}
      </div>
    `;

    card.addEventListener("click", function() {
      selecionarHeroi(heroi);
    });

    grid.appendChild(card);
  });
}

function criarStatLinha(rotulo, valor, maximo) {
  const pct = Math.round((valor / maximo) * 100);
  return `
    <div class="stat-linha">
      <span>${rotulo}: ${valor}</span>
      <div class="stat-barra-container">
        <div class="stat-barra" style="width: ${pct}%"></div>
      </div>
    </div>
  `;
}

function selecionarHeroi(heroi) {
  sessionStorage.setItem("heroi", JSON.stringify(heroi));
  window.location.href = "batalha.html";
}

renderizarHerois();
