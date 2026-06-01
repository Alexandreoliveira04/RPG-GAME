const GAME_TITLE = "RPG Battle";
const DANO_MINIMO = 1;

const dadosHeroi = sessionStorage.getItem("heroi");
if (!dadosHeroi) {
  window.location.href = "selecao.html";
}

let heroi   = Object.assign({}, JSON.parse(dadosHeroi));
let monstro = Object.assign({}, INIMIGOS[Math.floor(Math.random() * INIMIGOS.length)]);

if (heroi.vida === undefined) heroi.vida = heroi.vidaMaxima;
if (monstro.vida === undefined) monstro.vida = monstro.vidaMaxima;
heroi.vidaMaxima   = heroi.vida;
monstro.vidaMaxima = monstro.vida;

const elHeroiAvatar  = document.getElementById("heroi-avatar");
const elHeroiNome    = document.getElementById("heroi-nome");
const elHeroiHP      = document.getElementById("heroi-hp");
const elHeroiBarra   = document.getElementById("heroi-barra");
const elHeroiStats   = document.getElementById("heroi-stats");
const elHeroiCard    = document.getElementById("heroi-card");

const elMonstroAvatar = document.getElementById("monstro-avatar");
const elMonstroNome   = document.getElementById("monstro-nome");
const elMonstroHP     = document.getElementById("monstro-hp");
const elMonstroBarra  = document.getElementById("monstro-barra");
const elMonstroStats  = document.getElementById("monstro-stats");
const elMonstroCard   = document.getElementById("monstro-card");

const elBtnAtacar    = document.getElementById("btn-atacar");
const elBtnReiniciar = document.getElementById("btn-reiniciar");
const elBtnVoltar    = document.getElementById("btn-voltar");
const elMensagemFim  = document.getElementById("mensagem-fim");
const elLogConteudo  = document.getElementById("log-conteudo");


function inicializarCards() {
  document.querySelector(".titulo-jogo").textContent = GAME_TITLE;

  elHeroiAvatar.textContent  = heroi.emoji  || "🧝";
  elHeroiNome.textContent    = heroi.nome;
  elHeroiStats.innerHTML     = `<span>⚔️ ATK: ${heroi.ataque}</span><span>🛡️ DEF: ${heroi.defesa}</span>`;

  elMonstroAvatar.textContent = monstro.emoji || "👾";
  elMonstroNome.textContent   = monstro.nome;
  elMonstroStats.innerHTML    = `<span>⚔️ ATK: ${monstro.ataque}</span><span>🛡️ DEF: ${monstro.defesa}</span>`;
}

function calcularDano(ataque, defesa) {
  // Garante que todo ataque cause pelo menos 1 ponto de dano.
  const dano = ataque - defesa;
  return dano > DANO_MINIMO ? dano : DANO_MINIMO;
}

function atacar() {
  // Turno do heroi: calcula o dano e diminui a vida atual do monstro.
  const danoHeroi = calcularDano(heroi.ataque, monstro.defesa);
  monstro.vida -= danoHeroi;
  if (monstro.vida < 0) monstro.vida = 0;

  adicionarLog(`⚔️ ${heroi.nome} atacou ${monstro.nome} e causou ${danoHeroi} de dano!`);

  // Turno do monstro: ele revida antes de verificar o fim da batalha.
  const danoMonstro = calcularDano(monstro.ataque, heroi.defesa);
  heroi.vida -= danoMonstro;
  if (heroi.vida < 0) heroi.vida = 0;

  adicionarLog(`💥 ${monstro.nome} revidou e causou ${danoMonstro} de dano em ${heroi.nome}!`);

  atualizarTela();
  verificarFimDeJogo();
}

function atualizarTela() {
  // Atualiza textos e barras de HP de acordo com os valores atuais.
  const pctHeroi = (heroi.vida / heroi.vidaMaxima) * 100;
  elHeroiHP.textContent = `HP: ${heroi.vida} / ${heroi.vidaMaxima}`;
  elHeroiBarra.style.width = `${pctHeroi}%`;
  elHeroiBarra.classList.toggle("baixo", pctHeroi <= 30);

  const pctMonstro = (monstro.vida / monstro.vidaMaxima) * 100;
  elMonstroHP.textContent = `HP: ${monstro.vida} / ${monstro.vidaMaxima}`;
  elMonstroBarra.style.width = `${pctMonstro}%`;
  elMonstroBarra.classList.toggle("baixo", pctMonstro <= 30);
}

function adicionarLog(mensagem) {
  const p = document.createElement("p");
  p.textContent = mensagem;
  elLogConteudo.insertBefore(p, elLogConteudo.firstChild);
}

function verificarFimDeJogo() {
  if (monstro.vida <= 0 && heroi.vida <= 0) {
    exibirFimDeJogo("💀 Empate! Os dois caíram ao mesmo tempo!", false);
  } else if (monstro.vida <= 0) {
    exibirFimDeJogo(`🏆 Vitória! ${heroi.nome} derrotou ${monstro.nome}!`, true);
  } else if (heroi.vida <= 0) {
    exibirFimDeJogo(`💀 Derrota! ${monstro.nome} venceu a batalha...`, false);
  }
}

function exibirFimDeJogo(texto, vitoria) {
  elMensagemFim.textContent = texto;
  elMensagemFim.className = vitoria ? "vitoria" : "derrota";
  elMensagemFim.hidden = false;

  elBtnAtacar.disabled = true;
  elBtnReiniciar.hidden = false;

  if (monstro.vida <= 0) elMonstroCard.classList.add("derrotado");
  if (heroi.vida <= 0) elHeroiCard.classList.add("derrotado");

  adicionarLog(`--- ${texto} ---`);
}

function reiniciar() {
  window.location.href = "selecao.html";
}

elBtnAtacar.addEventListener("click", atacar);
elBtnReiniciar.addEventListener("click", reiniciar);
elBtnVoltar.addEventListener("click", function() {
  window.location.href = "selecao.html";
});

inicializarCards();
atualizarTela();
adicionarLog(`⚔️ ${heroi.nome} vs ${monstro.nome} — Que a batalha comece!`);
