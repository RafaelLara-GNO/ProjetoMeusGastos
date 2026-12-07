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

const API_URL = location.hostname == "localhost" || location.hostname == "127.0.0.1" ? "http://localhost:3000" : "/api";

function formatarMoeda(valor) {
    return parseFloat(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

async function carregarDashboard() {
    try {
        const [resGastos, resCategorias, resLimites] = await Promise.all([
            fetch(`${API_URL}/gastos`, { cache: 'no-store' }),
            fetch(`${API_URL}/categorias`, { cache: 'no-store' }),
            fetch(`${API_URL}/limites`, { cache: 'no-store' })
        ]);

        const gastos = await resGastos.json();
        const categorias = await resCategorias.json();
        const limites = await resLimites.json();

        let mesReferencia = "";
        const gastosSaida = gastos.filter(g => g.tipo === 'saida');

        if (gastosSaida.length > 0) {
            const gastosOrdenados = [...gastosSaida].sort((a, b) => new Date(b.data) - new Date(a.data));
            mesReferencia = gastosOrdenados[0].data.substring(0, 7); // ex: "2026-10"
        } else {
            const dataAtual = new Date();
            mesReferencia = `${dataAtual.getFullYear()}-${String(dataAtual.getMonth() + 1).padStart(2, '0')}`;
        }

        const gastosDoMes = gastosSaida.filter(g => g.data.startsWith(mesReferencia));
        const totalGasto = gastosDoMes.reduce((acc, g) => acc + g.valor, 0);

        const limiteObj = limites.find(l => l.mes === mesReferencia);
        const limiteMensal = limiteObj ? limiteObj.valor : 0;

        const barra = document.getElementById("barraProgresso");
        const preenchimento = document.getElementById("barraPreenchimento");
        const textoLimite = document.getElementById("texto-limite");

        if (limiteMensal > 0) {
            const porcentagem = Math.round((totalGasto / limiteMensal) * 100);
            const larguraVisor = Math.min(porcentagem, 100);

            barra.setAttribute("aria-valuenow", porcentagem);
            preenchimento.style.width = larguraVisor + "%";
            preenchimento.textContent = porcentagem + "%";

            preenchimento.classList.remove('bg-warning', 'bg-danger');
            if (porcentagem > 100) {
                preenchimento.classList.add('bg-danger');
            } else if (porcentagem >= 80) {
                preenchimento.classList.add('bg-warning');
            }

            textoLimite.innerHTML = `Gasto: <strong>${formatarMoeda(totalGasto)}</strong> de ${formatarMoeda(limiteMensal)} <br><small class="text-muted">(Referência: ${mesReferencia})</small>`;
        } else {
            preenchimento.style.width = "0%";
            preenchimento.textContent = "0%";
            textoLimite.innerHTML = `Gasto: <strong>${formatarMoeda(totalGasto)}</strong> (Sem limite definido para ${mesReferencia})`;
        }

        const somaPorCategoria = {};
        gastosDoMes.forEach(g => {
            somaPorCategoria[g.categoriaId] = (somaPorCategoria[g.categoriaId] || 0) + g.valor;
        });

        const top2Categorias = Object.keys(somaPorCategoria).map(idCat => {
            const categoria = categorias.find(c => c.id == parseInt(idCat));
            return {
                nome: categoria ? categoria.nome : "Outros",
                total: somaPorCategoria[idCat]
            };
        }).sort((a, b) => b.total - a.total).slice(0, 2);

        const listaCategorias = document.getElementById("lista-categorias");
        listaCategorias.innerHTML = "";

        if (top2Categorias.length === 0) {
            listaCategorias.innerHTML = '<div class="detalhes">Nenhum gasto neste mês.</div>';
        } else {
            top2Categorias.forEach(cat => {
                listaCategorias.innerHTML += `<div class="detalhes">${cat.nome}: <strong>${formatarMoeda(cat.total)}</strong></div>`;
            });
        }

        const ultimosGastos = [...gastos]
            .sort((a, b) => new Date(b.data) - new Date(a.data))
            .slice(0, 3);

        const listaUltimos = document.getElementById("lista-ultimos-gastos");
        listaUltimos.innerHTML = "";

        if (ultimosGastos.length === 0) {
            listaUltimos.innerHTML = '<div class="detalhes">Nenhuma transação registrada.</div>';
        } else {
            ultimosGastos.forEach(g => {
                const [ano, mes, dia] = g.data.split('-');
                const dataBR = `${dia}/${mes}/${ano}`;
                const cor = g.tipo === 'saida' ? 'text-danger' : 'text-success';
                const sinal = g.tipo === 'saida' ? '-' : '+';

                listaUltimos.innerHTML += `
                    <div class="detalhes d-flex justify-content-between border-bottom pb-1 mb-2">
                        <span>${g.descricao} <small class="text-muted">(${dataBR})</small></span>
                        <span class="${cor} fw-bold">${sinal} ${formatarMoeda(g.valor)}</span>
                    </div>
                `;
            });
        }

    } catch (erro) {
        console.error("Erro ao carregar dados da API:", erro);
        document.getElementById("texto-limite").textContent = "Erro de conexão. O json-server está rodando?";
    }
}

// Inicia as funções
carregarDashboard();