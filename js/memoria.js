
const emojis = [
    { nome: "livro", simbolo: "📚" },
    { nome: "bola", simbolo: "⚽" },
    { nome: "carro", simbolo: "🚗" },
    { nome: "gato", simbolo: "🐱" },
    { nome: "cachorro", simbolo: "🐶" },
    { nome: "coração", simbolo: "❤️" },
    { nome: "estrela", simbolo: "⭐" },
    { nome: "lapis", simbolo: "✏️" },
    { nome: "sol", simbolo: "☀️" },
    { nome: "flor", simbolo: "🌸" }
];

const nome = localStorage.getItem("nomeJogador") || "Jogador";
document.getElementById("playerName").textContent = nome;

// Gera opções de fase até 100
const faseSelect = document.getElementById("fase");
for (let i = 1; i <= 100; i++) {
    let option = document.createElement("option");
    option.value = i;
    option.textContent = "Fase " + i;
    faseSelect.appendChild(option);
}
faseSelect.addEventListener("change", () => iniciarJogo(parseInt(faseSelect.value)));

const pontuacaoSpan = document.getElementById("pontuacao");
const faseAtualSpan = document.getElementById("faseAtual");

function embaralhar(array) {
    return array.sort(() => Math.random() - 0.5);
}

function iniciarJogo(fase = 1) {
    const pares = Math.min(2 + Math.floor(fase / 10), emojis.length);
    faseAtualSpan.textContent = fase;
    const gameBoard = document.getElementById("gameBoard");
    gameBoard.innerHTML = "";

    let selecionados = emojis.slice(0, pares);
    let cartas = embaralhar([...selecionados, ...selecionados]);

    let primeiraCarta = null;
    let travado = false;
    let acertos = 0;
    let pontos = parseInt(localStorage.getItem("pontosMemoria_" + nome)) || 0;
    pontuacaoSpan.textContent = pontos;

    cartas.forEach((item) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <div class="emoji" style="visibility: hidden; font-size: 2.5em;">${item.simbolo}</div>
            <div class="label" style="visibility: hidden; font-size: 0.9em; color: black;">${item.nome}</div>
        `;

        card.addEventListener("click", () => {
            const emojiDiv = card.querySelector(".emoji");
            const labelDiv = card.querySelector(".label");

            if (travado || emojiDiv.style.visibility === "visible") return;

            emojiDiv.style.visibility = "visible";
            labelDiv.style.visibility = "visible";

            if (!primeiraCarta) {
                primeiraCarta = { card, item };
            } else {
                if (item.nome === primeiraCarta.item.nome) {
                    acertos++;
                    primeiraCarta = null;
                    if (acertos === pares) {
                        pontos += 10;
                        localStorage.setItem("pontosMemoria_" + nome, pontos);
                        pontuacaoSpan.textContent = pontos;
                        setTimeout(() => alert("Fase concluída!"), 300);
                    }
                } else {
                    travado = true;
                    setTimeout(() => {
                        emojiDiv.style.visibility = "hidden";
                        labelDiv.style.visibility = "hidden";
                        const prevEmoji = primeiraCarta.card.querySelector(".emoji");
                        const prevLabel = primeiraCarta.card.querySelector(".label");
                        prevEmoji.style.visibility = "hidden";
                        prevLabel.style.visibility = "hidden";
                        primeiraCarta = null;
                        travado = false;
                    }, 1000);
                }
            }
        });

        gameBoard.appendChild(card);
    });
}

// Começa na fase 1
iniciarJogo(1);
