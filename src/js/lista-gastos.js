
/* ==========================================
   MODO ESCURO - MEUS GASTOS
========================================== */

const temaSalvo = localStorage.getItem("temaMeusGastos");

if (temaSalvo === "escuro") {
    document.body.classList.add("modo-escuro");
}

const botaoTema = document.getElementById("botao-tema");

function atualizarTextoBotao() {
    if (!botaoTema) return;

    botaoTema.textContent =
        document.body.classList.contains("modo-escuro")
            ? "Ativar modo claro"
            : "Ativar modo escuro";
}

atualizarTextoBotao();

if (botaoTema) {
    botaoTema.addEventListener("click", function () {
        const modoEscuroAtivo =
            document.body.classList.toggle("modo-escuro");

        localStorage.setItem(
            "temaMeusGastos",
            modoEscuroAtivo ? "escuro" : "claro"
        );

        atualizarTextoBotao();
    });
}


/* ==========================================
   CONEXÃO COM O JSON SERVER
========================================== */

// Endereços do banco de dados
const API_BASE = location.hostname == "localhost" || location.hostname == "127.0.0.1" ? "http://localhost:3000" : "/api";
const API_GASTOS = API_BASE + "/gastos";
const API_CATEGORIAS = API_BASE + "/categorias";

// Elementos da página
const campoPesquisa = document.getElementById("pesquisa");
const filtroCategoria = document.getElementById("categoria");
const corpoListaGastos = document.getElementById("lista-gastos");

// Controles de ordenação das colunas
const controlesOrdenacao =
    document.querySelectorAll(".ordenar-coluna");

// Dados carregados do banco
let gastos = [];
let categoriasPorId = new Map();

// Ordenação selecionada
let colunaOrdenacao = null;
let criterioOrdenacao = "";


/* ==========================================
   NORMALIZAÇÃO DE TEXTOS
========================================== */

function normalizarTexto(texto) {
    return String(texto ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}


/* ==========================================
   IDENTIFICAÇÃO DAS CATEGORIAS
========================================== */

function obterCategoria(gasto) {

    // Procura o nome da categoria pelo ID
    const categoriaDoBanco =
        categoriasPorId.get(String(gasto.categoriaId));

    if (categoriaDoBanco) {
        return categoriaDoBanco;
    }

    // Compatibilidade com registros antigos
    return gasto.categoria ?? gasto.Cat ?? "Sem categoria";
}


/* ==========================================
   PREENCHIMENTO DO FILTRO DE CATEGORIAS
========================================== */

function preencherFiltroCategoria(categorias) {

    const valorAnterior = filtroCategoria.value;

    filtroCategoria.innerHTML = "";

    const opcaoTodas = document.createElement("option");
    opcaoTodas.value = "todas";
    opcaoTodas.textContent = "Todas as categorias";

    filtroCategoria.appendChild(opcaoTodas);

    categorias.forEach(function (categoria) {

        const opcao = document.createElement("option");

        opcao.value = normalizarTexto(categoria.nome);
        opcao.textContent = categoria.nome;

        filtroCategoria.appendChild(opcao);
    });

    const opcaoAnteriorExiste = Array.from(
        filtroCategoria.options
    ).some(function (opcao) {
        return opcao.value === valorAnterior;
    });

    filtroCategoria.value =
        opcaoAnteriorExiste ? valorAnterior : "todas";
}


/* ==========================================
   FORMATAÇÃO DAS DATAS
========================================== */

function formatarData(data) {

    if (!data) return "";

    const texto = String(data);

    if (/^\d{4}-\d{2}-\d{2}$/.test(texto)) {

        const [ano, mes, dia] = texto.split("-");

        return `${dia}/${mes}/${ano}`;
    }

    return texto;
}


/* ==========================================
   CONVERSÃO DAS DATAS PARA ORDENAÇÃO
========================================== */

function obterDataOrdenacao(data) {

    const texto = String(data ?? "").trim();

    if (/^\d{4}-\d{2}-\d{2}/.test(texto)) {

        const [ano, mes, dia] =
            texto.substring(0, 10).split("-");

        return new Date(
            Number(ano),
            Number(mes) - 1,
            Number(dia)
        ).getTime();
    }

    if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(texto)) {

        const [dia, mes, ano] = texto.split("/");

        return new Date(
            Number(ano),
            Number(mes) - 1,
            Number(dia)
        ).getTime();
    }

    return 0;
}


/* ==========================================
   CONVERSÃO DOS VALORES
========================================== */

function obterValorNumerico(valor) {

    if (typeof valor === "number") {
        return Number.isFinite(valor) ? valor : 0;
    }

    let texto = String(valor ?? "")
        .replace(/R\$/gi, "")
        .replace(/\s/g, "")
        .trim();

    if (texto.includes(",")) {
        texto = texto
            .replace(/\./g, "")
            .replace(",", ".");
    }

    const numero = Number(texto);

    return Number.isFinite(numero) ? numero : 0;
}


function formatarValor(valor) {

    if (valor === "" || valor === null || valor === undefined) {
        return "";
    }

    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(obterValorNumerico(valor));
}


/* ==========================================
   CRIAÇÃO DAS LINHAS DA TABELA
========================================== */

function criarLinhaGasto(gasto) {

    const linha = document.createElement("tr");

    const descricao =
        gasto.descricao ?? gasto.nome ?? "";

    const categoria = obterCategoria(gasto);

    const data = gasto.data ?? gasto.Data ?? "";

    const valor = gasto.valor ?? gasto.Valor ?? "";

    const informacoes = [
        descricao,
        categoria,
        formatarData(data),
        formatarValor(valor)
    ];

    informacoes.forEach(function (informacao) {

        const celula = document.createElement("td");

        celula.textContent = informacao;

        linha.appendChild(celula);
    });

    return linha;
}


/* ==========================================
   ORDENAÇÃO DOS GASTOS
========================================== */

function compararGastos(gastoA, gastoB) {

    let comparacao = 0;

    const descricaoA =
        String(gastoA.descricao ?? gastoA.nome ?? "");

    const descricaoB =
        String(gastoB.descricao ?? gastoB.nome ?? "");

    const categoriaA = obterCategoria(gastoA);
    const categoriaB = obterCategoria(gastoB);

    // Ordenação por descrição
    if (colunaOrdenacao === 0) {

        comparacao = descricaoA.localeCompare(
            descricaoB,
            "pt-BR",
            { sensitivity: "base", numeric: true }
        );
    }

    // Ordenação por categoria
    else if (colunaOrdenacao === 1) {

        comparacao = categoriaA.localeCompare(
            categoriaB,
            "pt-BR",
            { sensitivity: "base", numeric: true }
        );
    }

    // Ordenação por data
    else if (colunaOrdenacao === 2) {

        comparacao =
            obterDataOrdenacao(gastoA.data) -
            obterDataOrdenacao(gastoB.data);
    }

    // Ordenação por valor
    else if (colunaOrdenacao === 3) {

        comparacao =
            obterValorNumerico(gastoA.valor) -
            obterValorNumerico(gastoB.valor);
    }

    const decrescente = [
        "za",
        "recentes",
        "maior"
    ].includes(criterioOrdenacao);

    return decrescente ? -comparacao : comparacao;
}


/* ==========================================
   PESQUISA E FILTRO
========================================== */

function renderizarGastos() {

    const termoPesquisa = normalizarTexto(
        campoPesquisa.value
    );

    const categoriaSelecionada = normalizarTexto(
        filtroCategoria.value
    );

    // Filtra os gastos
    let gastosFiltrados = gastos.filter(function (gasto) {

        const descricao = normalizarTexto(
            gasto.descricao ?? gasto.nome ?? ""
        );

        const categoria = normalizarTexto(
            obterCategoria(gasto)
        );

        const correspondePesquisa =
            descricao.includes(termoPesquisa) ||
            categoria.includes(termoPesquisa);

        const correspondeCategoria =
            categoriaSelecionada === "todas" ||
            categoria === categoriaSelecionada;

        return correspondePesquisa && correspondeCategoria;
    });

    // Ordena os resultados
    if (colunaOrdenacao !== null && criterioOrdenacao) {

        gastosFiltrados.sort(compararGastos);
    }

    // Limpa a tabela antes de mostrar os resultados
    corpoListaGastos.innerHTML = "";

    if (gastosFiltrados.length === 0) {

        const linha = document.createElement("tr");
        const celula = document.createElement("td");

        celula.colSpan = 4;
        celula.textContent = "Nenhum gasto encontrado.";

        linha.appendChild(celula);
        corpoListaGastos.appendChild(linha);

        return;
    }

    // Adiciona os gastos na tabela
    gastosFiltrados.forEach(function (gasto) {

        const linha = criarLinhaGasto(gasto);

        corpoListaGastos.appendChild(linha);
    });
}


/* ==========================================
   EVENTOS DOS FILTROS
========================================== */

campoPesquisa.addEventListener("input", renderizarGastos);

filtroCategoria.addEventListener("change", renderizarGastos);


/* ==========================================
   EVENTOS DA ORDENAÇÃO
========================================== */

controlesOrdenacao.forEach(function (controle) {

    controle.addEventListener("change", function () {

        // Limpa a ordenação
        if (this.value === "") {

            colunaOrdenacao = null;
            criterioOrdenacao = "";

            renderizarGastos();

            return;
        }

        colunaOrdenacao = Number(this.dataset.coluna);
        criterioOrdenacao = this.value;

        // Apenas uma coluna ordenada por vez
        controlesOrdenacao.forEach(function (outroControle) {

            if (outroControle !== controle) {
                outroControle.value = "";
            }
        });

        renderizarGastos();
    });
});


/* ==========================================
   CARREGAMENTO DOS DADOS DO JSON SERVER
========================================== */

async function carregarGastos() {

    try {

        const [respostaGastos, respostaCategorias] =
            await Promise.all([
                fetch(API_GASTOS),
                fetch(API_CATEGORIAS)
            ]);

        if (!respostaGastos.ok || !respostaCategorias.ok) {
            throw new Error("Não foi possível acessar o banco de dados.");
        }

        const [dadosGastos, dadosCategorias] =
            await Promise.all([
                respostaGastos.json(),
                respostaCategorias.json()
            ]);

        if (!Array.isArray(dadosGastos) ||
            !Array.isArray(dadosCategorias)) {

            throw new Error("Os dados recebidos não estão no formato esperado.");
        }

        // Relaciona o ID da categoria ao nome
        categoriasPorId = new Map(
            dadosCategorias.map(function (categoria) {
                return [
                    String(categoria.id),
                    categoria.nome
                ];
            })
        );

        // Guarda os gastos recebidos do servidor
        gastos = dadosGastos;

        // Atualiza as categorias disponíveis no filtro
        preencherFiltroCategoria(dadosCategorias);

        // Mostra os gastos
        renderizarGastos();

        console.log("Gastos carregados:", gastos.length);

    } catch (erro) {

        console.error("Erro ao carregar os gastos:", erro);

        corpoListaGastos.innerHTML = "";

        const linha = document.createElement("tr");
        const celula = document.createElement("td");

        celula.colSpan = 4;

        celula.textContent =
            "Não foi possível carregar os gastos. Verifique se o JSON Server está funcionando.";

        linha.appendChild(celula);
        corpoListaGastos.appendChild(linha);
    }
}


/* ==========================================
   ATUALIZAÇÃO AO VOLTAR PARA A PÁGINA
========================================== */

window.addEventListener("focus", carregarGastos);


/* ==========================================
   INICIALIZAÇÃO
========================================== */

carregarGastos();


