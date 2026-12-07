// ===== FORMULÁRIO: salva o gasto na API e no localStorage =====
document.addEventListener("DOMContentLoaded", async function () {
    const formGasto = document.getElementById("formGasto");
    const selectCategoria = document.getElementById("Cat");

    // Preenche o select com as categorias do db.json (função do api.js)
    try {
        await carregarCategorias(selectCategoria, false);
    } catch (erro) {
        console.error("Erro ao carregar categorias:", erro);
        alert("Não foi possível carregar as categorias. O json-server está rodando?");
    }

    formGasto.addEventListener("submit", async function (event) {
        event.preventDefault();

        const descricao = document.getElementById("descricao").value.trim();
        const valor = document.getElementById("valor").value;
        const categoria = selectCategoria.value;
        const data = document.getElementById("Data").value;

        if (!descricao || !valor || !categoria || !data) {
            alert("Por favor, preencha todos os campos do formulário.");
            return;
        }

        if (Number(valor) <= 0) {
            alert("O valor precisa ser maior que zero.");
            return;
        }

        // Sem id: quem cria o id é o json-server
        const novoGasto = {
            descricao: descricao,
            valor: Number(valor),
            categoriaId: Number(categoria),
            data: data,
            tipo: "saida"
        };

        // 1. API do grupo (função enviar do api.js): devolve o gasto já com o id
        let gastoSalvo = novoGasto;
        try {
            gastoSalvo = await enviar("gastos", "POST", novoGasto);
        } catch (erroApi) {
            console.warn("Não foi possível salvar na API:", erroApi);
            gastoSalvo = { ...novoGasto, id: Date.now() }; // plano B
        }

        // 2. localStorage, chave "gastos" (pedido da colega da lista)
        try {
            const listaGastos = JSON.parse(localStorage.getItem("gastos")) || [];
            listaGastos.push(gastoSalvo);
            localStorage.setItem("gastos", JSON.stringify(listaGastos));
        } catch (erroLocal) {
            console.error("Erro ao salvar no localStorage:", erroLocal);
        }

        // 3. Redireciona para a lista de gastos
        window.location.href = "lista-gastos.html";
    });
});

// ===== MENU LATERAL: abre/fecha e lembra a escolha =====
document.addEventListener("DOMContentLoaded", function () {
    const abrirMenu = document.getElementById("abrirMenu");
    const fecharMenu = document.getElementById("fecharMenu");
    const fundoMenu = document.getElementById("fundoMenu");
    const celular = window.matchMedia("(max-width: 767px)");

    function definirMenu(aberto) {
        document.body.classList.toggle("menu-fechado", !aberto);
        abrirMenu.setAttribute("aria-expanded", aberto);
        try { localStorage.setItem("menuAberto", aberto); } catch (e) {}
    }

    let salvo = null;
    try { salvo = localStorage.getItem("menuAberto"); } catch (e) {}
    // No celular o menu começa fechado
    definirMenu(celular.matches ? false : salvo !== "false");

    abrirMenu.addEventListener("click", function () {
        definirMenu(document.body.classList.contains("menu-fechado"));
    });
    fecharMenu.addEventListener("click", function () { definirMenu(false); });
    fundoMenu.addEventListener("click", function () { definirMenu(false); });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && celular.matches) definirMenu(false);
    });
});

// ===== MODO ESCURO: alterna o tema e lembra a escolha =====
document.addEventListener("DOMContentLoaded", function () {
    const botao = document.getElementById("botao-tema");

    function aplicarTema(escuro) {
        document.body.classList.toggle("modo-escuro", escuro);
        botao.textContent = escuro ? "Ativar modo claro" : "Ativar modo escuro";
    }

    let salvo = null;
    try { salvo = localStorage.getItem("temaMeusGastos"); } catch (e) {}
    aplicarTema(salvo === "escuro");

    botao.addEventListener("click", function () {
        const escuro = !document.body.classList.contains("modo-escuro");
        aplicarTema(escuro);
        try { localStorage.setItem("temaMeusGastos", escuro ? "escuro" : "claro"); } catch (e) {}
    });
});