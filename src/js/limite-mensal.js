const API_URL = (location.hostname == "localhost" || location.hostname == "127.0.0.1" ? "http://localhost:3000" : "/api") + "/limites";

// Mapeamento dos elementos do HTML
const inputMaximo = document.getElementById('inputMaximo');
const barraLimite = document.getElementById('barraLimite');
const valorEscolhido = document.getElementById('valorEscolhido');
const btnSalvarLimite = document.getElementById('btnSalvarLimite');

let idLimiteAtual = null;

function obterMesAtual() {
    const data = new Date();
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    return `${ano}-${mes}`;
}

function atualizarVisor(valor) {
    const valorFormatado = parseFloat(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    valorEscolhido.textContent = valorFormatado;
}

async function carregarLimiteDoMes() {
    const mesAtual = obterMesAtual();

    try {
        const resposta = await fetch(`${API_URL}?mes=${mesAtual}`);
        const limites = await resposta.json();

        if (limites.length > 0) {
            const limiteEncontrado = limites[0];
            idLimiteAtual = limiteEncontrado.id;

            if (limiteEncontrado.valor > barraLimite.max) {
                barraLimite.max = limiteEncontrado.valor;
                inputMaximo.value = limiteEncontrado.valor;
            }

            barraLimite.value = limiteEncontrado.valor;
        }

        atualizarVisor(barraLimite.value);

    } catch (erro) {
        console.error("Erro ao carregar o limite mensal:", erro);
        alert("Não foi possível conectar com o banco de dados (json-server).");
    }
}

barraLimite.addEventListener('input', (evento) => {
    atualizarVisor(evento.target.value);
});

inputMaximo.addEventListener('input', (evento) => {
    const novoMaximo = evento.target.value;

    if (novoMaximo && parseInt(novoMaximo) > 0) {
        barraLimite.max = novoMaximo;

        if (parseInt(barraLimite.value) > parseInt(novoMaximo)) {
            barraLimite.value = novoMaximo;
            atualizarVisor(novoMaximo);
        }
    }
});

btnSalvarLimite.addEventListener('click', async () => {
    const valorSelecionado = parseFloat(barraLimite.value);
    const mesAtual = obterMesAtual();

    const dadosLimite = {
        mes: mesAtual,
        valor: valorSelecionado
    };

    try {
        if (idLimiteAtual) {
            await fetch(`${API_URL}/${idLimiteAtual}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dadosLimite)
            });
            alert("Limite atualizado com sucesso!");
        } else {
            const resposta = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dadosLimite)
            });
            const limiteCriado = await resposta.json();

            idLimiteAtual = limiteCriado.id;
            alert("Novo limite mensal definido com sucesso!");
        }
    } catch (erro) {
        console.error("Erro ao salvar o limite:", erro);
        alert("Ocorreu um erro ao salvar seu limite.");
    }
});

const abrirMenu = document.getElementById('abrirMenu');
const fecharMenu = document.getElementById('fecharMenu');
const fundoMenu = document.getElementById('fundoMenu');
const celular = window.matchMedia('(max-width: 767px)');

function definirMenu(aberto) {
    document.body.classList.toggle('menu-fechado', !aberto);
    abrirMenu.setAttribute('aria-expanded', aberto);
    try { localStorage.setItem('menuAberto', aberto); } catch (e) { }
}

let salvo = null;
try { salvo = localStorage.getItem('menuAberto'); } catch (e) { }
definirMenu(celular.matches ? false : salvo !== 'false');

abrirMenu.addEventListener('click', () => definirMenu(document.body.classList.contains('menu-fechado')));
fecharMenu.addEventListener('click', () => definirMenu(false));
fundoMenu.addEventListener('click', () => definirMenu(false));
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && celular.matches) definirMenu(false);
});

const botaoTema = document.getElementById('botao-tema');
const body = document.body;

if (localStorage.getItem('tema') === 'escuro') {
    body.classList.add('modo-escuro');
    botaoTema.textContent = 'Desativar modo escuro';
}

botaoTema.addEventListener('click', () => {
    body.classList.toggle('modo-escuro');

    if (body.classList.contains('modo-escuro')) {
        localStorage.setItem('tema', 'escuro');
        botaoTema.textContent = 'Desativar modo escuro';
    } else {
        localStorage.setItem('tema', 'claro');
        botaoTema.textContent = 'Ativar modo escuro';
    }
});

// Inicializa a página carregando os dados assim que o script é lido
carregarLimiteDoMes();