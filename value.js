// ======================================================
// ⚡ Jogo da Velha Futurista (by Ramon Barbosa)
// ======================================================

// Estado do jogo
let jogador = "X";
let vencedor = null;

// Seletores da interface
const jogadorSelecionado = document.getElementById("jogador-selecionado");
const vencedorSelecionado = document.getElementById("vencedor-selecionado");

// Sons pré-carregados
const somClique = new Audio("sounds/click.mp3");
const somVitoria = new Audio("sounds/win.mp3");
somClique.volume = 0.4;
somVitoria.volume = 0.6;

// Inicialização
document.addEventListener("DOMContentLoaded", iniciarJogo);

function iniciarJogo() {
  mudarJogador("X");
  vencedorSelecionado.innerHTML = "";
  [...document.getElementsByClassName("quadrado")].forEach((q) => {
    q.innerHTML = "-";
    q.style.color = "#00ffff";
    q.style.background = "rgba(255,255,255,0.05)";
    q.style.boxShadow = "none";
  });
}

// ======================================================
// 🟢 Escolher Quadrado
// ======================================================
function escolher_quadrado(id) {
  if (vencedor) return;

  const quadrado = document.getElementById(id);
  if (quadrado.innerHTML !== "-") return;

  quadrado.innerHTML = jogador;
  quadrado.style.color = "#00ffff";
  somClique.play();

  jogador = jogador === "X" ? "O" : "X";
  mudarJogador(jogador);
  checarVencedor();
}

// ======================================================
// 🧠 Atualiza jogador atual
// ======================================================
function mudarJogador(valor) {
  jogador = valor;
  jogadorSelecionado.innerHTML = jogador;
}

// ======================================================
// 🧩 Lógica para verificar vitória
// ======================================================
function checarVencedor() {
  const q = [];
  for (let i = 1; i <= 9; i++) q[i] = document.getElementById(i);

  const combinacoes = [
    [q[1], q[2], q[3]],
    [q[4], q[5], q[6]],
    [q[7], q[8], q[9]],
    [q[1], q[4], q[7]],
    [q[2], q[5], q[8]],
    [q[3], q[6], q[9]],
    [q[1], q[5], q[9]],
    [q[3], q[5], q[7]],
  ];

  for (const [a, b, c] of combinacoes) {
    if (checaSequencia(a, b, c)) {
      destacarVitoria(a, b, c);
      definirVencedor(a);
      somVitoria.play();
      return;
    }
  }

  // 🟡 Detecta empate
  const todosPreenchidos = [...document.getElementsByClassName("quadrado")].every(
    (q) => q.innerHTML !== "-"
  );

  if (todosPreenchidos && !vencedor) {
    vencedorSelecionado.innerHTML = "EMPATE 🤖";
  }
}

// ======================================================
// 🏆 Define o vencedor
// ======================================================
function definirVencedor(quadrado) {
  vencedor = quadrado.innerHTML;
  vencedorSelecionado.innerHTML = vencedor;
}

// ======================================================
// 🌈 Efeito visual na linha vencedora
// ======================================================
function destacarVitoria(a, b, c) {
  [a, b, c].forEach((q) => {
    q.style.background = "linear-gradient(135deg, #00ffcc55, #00ffff33)";
    q.style.boxShadow = "0 0 25px #00fff0, 0 0 80px #00e5ff";
    q.style.color = "#000";
    q.style.transition = "all 0.4s ease";
    q.style.animation = "glow-win 1s infinite alternate";
  });
}

// ======================================================
// 🔎 Verifica se há uma linha vencedora
// ======================================================
function checaSequencia(a, b, c) {
  return (
    a.innerHTML !== "-" &&
    a.innerHTML === b.innerHTML &&
    b.innerHTML === c.innerHTML
  );
}

// ======================================================
// 🔄 Reiniciar o jogo
// ======================================================
function reiniciar() {
  jogador = "X";
  vencedor = null;
  vencedorSelecionado.innerHTML = "";

  [...document.getElementsByClassName("quadrado")].forEach((q) => {
    q.style.background = "rgba(255,255,255,0.05)";
    q.style.boxShadow = "none";
    q.style.color = "#00ffff";
    q.innerHTML = "-";
    q.style.animation = "none";
  });

  mudarJogador("X");
}
