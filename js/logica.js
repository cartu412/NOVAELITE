
const nome = localStorage.getItem("nomeJogador") || "Jogador";
document.getElementById("playerName").textContent = nome;

let faseAtual = 1;
let pontuacao = parseInt(localStorage.getItem("pontosLogica_" + nome)) || 0;

document.getElementById("faseAtual").textContent = faseAtual;
document.getElementById("pontuacao").textContent = pontuacao;

const perguntaElem = document.getElementById("pergunta");
const alternativasElem = document.getElementById("alternativas");

function carregarFase() {
    const dados = perguntas[faseAtual - 1];
    perguntaElem.textContent = dados.pergunta;
    alternativasElem.innerHTML = "";

    dados.alternativas.forEach((alt, i) => {
        const btn = document.createElement("button");
        btn.textContent = alt;
        btn.onclick = () => verificarResposta(i, dados.correta);
        alternativasElem.appendChild(btn);
    });
}

function verificarResposta(selecionada, correta) {
    if (selecionada === correta) {
        pontuacao += 10;
        localStorage.setItem("pontosLogica_" + nome, pontuacao);
        document.getElementById("pontuacao").textContent = pontuacao;
        alert("Resposta correta!");
    } else {
        alert("Resposta incorreta!");
    }

    if (faseAtual < 100) {
        faseAtual++;
        document.getElementById("faseAtual").textContent = faseAtual;
        carregarFase();
    } else {
        alert("Parabéns! Você completou todas as fases.");
    }
}

carregarFase();
