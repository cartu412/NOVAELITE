
const nome = localStorage.getItem("nomeJogador") || "Jogador";
document.getElementById("playerName").textContent = nome;

let indice = 0;
let pontuacao = parseInt(localStorage.getItem("pontosLeitura_" + nome)) || 0;
document.getElementById("pontuacao").textContent = pontuacao;

const fraseEl = document.getElementById("fraseExibida");
const opcoesEl = document.getElementById("opcoes");

// Feedback visual
const feedbackEl = document.createElement("div");
feedbackEl.id = "feedback";
feedbackEl.style.marginTop = "20px";
feedbackEl.style.fontSize = "1.1em";
feedbackEl.style.color = "white";
feedbackEl.style.fontWeight = "bold";
feedbackEl.style.textAlign = "center";
document.querySelector(".container").appendChild(feedbackEl);

// Botão de próxima fase
const btnProxima = document.createElement("button");
btnProxima.textContent = "Próxima Fase";
btnProxima.style.display = "none";
btnProxima.style.marginTop = "20px";
btnProxima.style.padding = "10px 20px";
btnProxima.style.fontSize = "1em";
btnProxima.style.borderRadius = "8px";
btnProxima.style.border = "none";
btnProxima.style.backgroundColor = "#28a745";
btnProxima.style.color = "white";
btnProxima.style.cursor = "pointer";
btnProxima.onclick = () => {
    indice++;
    mostrarFrase();
};
document.querySelector(".container").appendChild(btnProxima);

function mostrarFrase() {
    if (indice >= frases.length) {
        fraseEl.textContent = "Parabéns! Você completou todas as frases.";
        opcoesEl.innerHTML = "";
        feedbackEl.textContent = "";
        btnProxima.style.display = "none";
        return;
    }

    const atual = frases[indice];
    fraseEl.textContent = atual.frase;
    opcoesEl.innerHTML = "";
    feedbackEl.textContent = "";
    btnProxima.style.display = "none";

    atual.opcoes.forEach((opc, idx) => {
        const btn = document.createElement("button");
        btn.textContent = opc;
        btn.disabled = false;
        btn.onclick = () => verificarResposta(idx, atual.correta);
        opcoesEl.appendChild(btn);
    });
}

function verificarResposta(selecionada, correta) {
    const botoes = document.querySelectorAll(".alternativas button");
    botoes.forEach(btn => btn.disabled = true);

    if (selecionada === correta) {
        pontuacao += 10;
        feedbackEl.textContent = "✅ Muito bem! Resposta certa.";
    } else {
        feedbackEl.textContent = "❌ Ops! Resposta errada.";
    }

    localStorage.setItem("pontosLeitura_" + nome, pontuacao);
    document.getElementById("pontuacao").textContent = pontuacao;

    btnProxima.style.display = "block";
}

mostrarFrase();
