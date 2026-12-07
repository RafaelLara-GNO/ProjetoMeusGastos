document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY_LIMITE = "meusGastos_limiteMensal";
    const STORAGE_KEY_TEMA = "temaMeusGastos";

    // Elementos do Tema (Modo Escuro)
    const btnTema = document.getElementById("btn-tema");

    // Elementos do Menu Lateral (#menu, #fecharMenu, #fundoMenu, #abrirMenu)
    const pageLayout = document.getElementById("pageLayout");
    const menuLateral = document.getElementById("menu");
    const btnFecharMenu = document.getElementById("fecharMenu");
    const btnAbrirMenu = document.getElementById("abrirMenu");
    const fundoMenu = document.getElementById("fundoMenu");

    // Elementos do Formulário
    const form = document.getElementById("form-editar-gasto");
    const selectGasto = document.getElementById("gasto-selecionado");
    const inputDescricao = document.getElementById("descricao");
    const selectCategoria = document.getElementById("categoria");
    const inputValor = document.getElementById("valor");
    const inputData = document.getElementById("data");
    const radiosTipo = document.querySelectorAll('input[name="tipo"]');
    const btnCancelar = document.getElementById("btn-cancelar");
    const feedbackBanner = document.getElementById("feedback-banner");

    // Elementos do Indicador Positivo / Negativo
    const quantiaIndicador = document.getElementById("quantia-indicador");
    const quantiaBadge = document.getElementById("quantia-badge");
    const quantiaPreview = document.getElementById("quantia-preview");

    // Elementos do Limite Mensal
    const budgetBox = document.getElementById("budget-box");
    const limiteValorEl = document.getElementById("limite-mensal-valor");
    const alertaLimiteEl = document.getElementById("alerta-limite");
    const btnEditarLimite = document.getElementById("btn-editar-limite");

    // Recupera o ID passado na URL (ex: editar-gastos.html?id=1731700000)
    const params = new URLSearchParams(window.location.search);
    let gastoId = params.get("id");
    let gastos = [];
    let categorias = [];

    // =========================
    // MENU LATERAL
    // =========================

    function isMobile() {
        return window.innerWidth <= 650;
    }

    function abrirMenu() {
        if (!menuLateral) return;

        if (isMobile()) {
            menuLateral.classList.add("aberto");
            if (fundoMenu) fundoMenu.classList.add("ativo");
            document.body.style.overflow = "hidden";
        } else {
            menuLateral.classList.remove("oculta");
            if (pageLayout) pageLayout.classList.remove("menu-recolhido");
        }

        if (btnAbrirMenu) btnAbrirMenu.setAttribute("aria-expanded", "true");
    }

    function fecharMenu() {
        if (!menuLateral) return;

        if (isMobile()) {
            menuLateral.classList.remove("aberto");
            if (fundoMenu) fundoMenu.classList.remove("ativo");
            document.body.style.overflow = "";
        } else {
            menuLateral.classList.add("oculta");
            if (pageLayout) pageLayout.classList.add("menu-recolhido");
        }

        if (btnAbrirMenu) btnAbrirMenu.setAttribute("aria-expanded", "false");
    }

    function inicializarMenuLateral() {
        if (btnFecharMenu) {
            btnFecharMenu.addEventListener("click", fecharMenu);
        }

        if (btnAbrirMenu) {
            btnAbrirMenu.addEventListener("click", abrirMenu);
        }

        if (fundoMenu) {
            fundoMenu.addEventListener("click", fecharMenu);
        }

        // Fecha ao pressionar ESC no mobile
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && isMobile() && menuLateral?.classList.contains("aberto")) {
                fecharMenu();
            }
        });

        // Ajusta estados ao redimensionar a janela entre mobile e desktop
        window.addEventListener("resize", () => {
            if (!isMobile()) {
                menuLateral?.classList.remove("aberto");
                fundoMenu?.classList.remove("ativo");
                document.body.style.overflow = "";
            }
        });
    }

    // =========================
    // MODO ESCURO
    // =========================

    function aplicarTema(escuro) {
        document.body.classList.toggle("modo-escuro", escuro);

        if (btnTema) {
            btnTema.textContent = escuro ? "Desativar modo escuro" : "Ativar modo escuro";
            btnTema.setAttribute("aria-pressed", String(escuro));
        }
    }

    function inicializarTema() {
        const temaSalvo = localStorage.getItem(STORAGE_KEY_TEMA);
        const iniciarEscuro = temaSalvo === "escuro";
        aplicarTema(iniciarEscuro);

        if (btnTema) {
            btnTema.addEventListener("click", () => {
                const ativarEscuro = !document.body.classList.contains("modo-escuro");
                aplicarTema(ativarEscuro);
                localStorage.setItem(STORAGE_KEY_TEMA, ativarEscuro ? "escuro" : "claro");
            });
        }
    }

    // =========================
    // FUNÇÕES AUXILIARES
    // =========================

    function formatarMoeda(valor) {
        return Number(valor).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    function obterLimiteMensal() {
        const salvo = localStorage.getItem(STORAGE_KEY_LIMITE);
        return salvo ? parseFloat(salvo) : 1000.00;
    }

    function exibirFeedback(mensagem, tipo = "sucesso") {
        if (!feedbackBanner) return;
        feedbackBanner.textContent = mensagem;
        feedbackBanner.className = `feedback-banner ${tipo}`;
        feedbackBanner.hidden = false;
        feedbackBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    // =========================
    // ESTILO POSITIVO / NEGATIVO
    // =========================

    function atualizarEstiloQuantia() {
        const tipoSelecionado = document.querySelector('input[name="tipo"]:checked')?.value || "saida";
        const valorNumerico = Math.abs(parseFloat(inputValor.value)) || 0;
        const valorFormatado = formatarMoeda(valorNumerico);
        const isSaida = tipoSelecionado === "saida";

        inputValor.classList.toggle("valor-negativo", isSaida);
        inputValor.classList.toggle("valor-positivo", !isSaida);

        if (quantiaIndicador && quantiaBadge && quantiaPreview) {
            quantiaIndicador.classList.toggle("negativo", isSaida);
            quantiaIndicador.classList.toggle("positivo", !isSaida);

            quantiaBadge.textContent = isSaida ? "Quantia negativa" : "Quantia positiva";
            quantiaPreview.textContent = isSaida ? `- ${valorFormatado}` : `+ ${valorFormatado}`;
        }
    }

    // =========================
    // CARREGAR DADOS NA TELA
    // =========================

    function carregarDadosDoGasto(gastoEncontrado) {
        if (!gastoEncontrado) {
            form.hidden = true;
            return;
        }

        inputDescricao.value = gastoEncontrado.descricao || "";
        const categoria = categorias.find(item =>
            String(item.id) === String(gastoEncontrado.categoriaId)
        ) || categorias.find(item =>
            item.nome.toLocaleLowerCase("pt-BR") ===
            String(gastoEncontrado.categoria || "").toLocaleLowerCase("pt-BR")
        );
        selectCategoria.value = categoria ? String(categoria.id) : "";
        inputValor.value = Math.abs(Number(gastoEncontrado.valor)).toFixed(2);
        inputData.value = gastoEncontrado.data || "";
        form.hidden = false;

        radiosTipo.forEach(radio => {
            const marcado = radio.value === gastoEncontrado.tipo;
            radio.checked = marcado || (!gastoEncontrado.tipo && radio.value === "saida");
            radio.closest(".type-option").classList.toggle("selected", radio.checked);
        });
        atualizarEstiloQuantia();
        atualizarExibicaoLimite();
    }

    function atualizarUrlGasto(id) {
        const url = new URL(window.location.href);
        if (id) {
            url.searchParams.set("id", id);
        } else {
            url.searchParams.delete("id");
        }
        window.history.replaceState({}, "", url);
    }

    function selecionarGasto(id) {
        gastoId = id;
        atualizarUrlGasto(id);
        const gasto = gastos.find(item => String(item.id) === String(id));
        carregarDadosDoGasto(gasto);
    }

    async function carregarDados() {
        try {
            const [respostaGastos, respostaCategorias] = await Promise.all([
                fetch(`${API}/gastos`),
                fetch(`${API}/categorias`)
            ]);

            if (!respostaGastos.ok || !respostaCategorias.ok) {
                throw new Error("Não foi possível acessar a API de gastos e categorias.");
            }

            const [dadosGastos, dadosCategorias] = await Promise.all([
                respostaGastos.json(),
                respostaCategorias.json()
            ]);

            if (!Array.isArray(dadosGastos) || !Array.isArray(dadosCategorias)) {
                throw new Error("A API retornou dados em formato inválido.");
            }

            gastos = dadosGastos;
            categorias = dadosCategorias;

            selectCategoria.replaceChildren(new Option("Selecione uma categoria", ""));
            categorias.forEach(categoria => {
                selectCategoria.add(new Option(categoria.nome, String(categoria.id)));
            });

            selectGasto.replaceChildren(new Option("Selecione um lançamento", ""));
            gastos.forEach(gasto => {
                const data = gasto.data ? ` - ${gasto.data}` : "";
                selectGasto.add(new Option(
                    `${gasto.descricao || "Lançamento"}${data} (${formatarMoeda(gasto.valor)})`,
                    String(gasto.id)
                ));
            });

            if (gastos.length === 0) {
                selectGasto.replaceChildren(new Option("Nenhum lançamento cadastrado", ""));
                selectGasto.disabled = true;
                return;
            }

            if (gastoId) {
                const existe = gastos.some(item => String(item.id) === String(gastoId));
                if (!existe) {
                    gastoId = "";
                    atualizarUrlGasto("");
                    exibirFeedback("Lançamento não encontrado. Selecione outro lançamento.", "erro");
                }
            }

            selectGasto.value = gastoId || "";
            carregarDadosDoGasto(gastos.find(item => String(item.id) === String(gastoId)));
        } catch (erro) {
            console.error("Erro ao carregar dados para edição:", erro);
            selectGasto.replaceChildren(new Option("Não foi possível carregar os lançamentos", ""));
            selectGasto.disabled = true;
            exibirFeedback("Não foi possível carregar os lançamentos. Verifique se a API está funcionando.", "erro");
        }
    }

    function atualizarExibicaoLimite() {
        const limite = obterLimiteMensal();
        limiteValorEl.textContent = formatarMoeda(limite);

        const valorAtual = parseFloat(inputValor.value) || 0;
        const tipoSelecionado = document.querySelector('input[name="tipo"]:checked')?.value;

        const ultrapassou = tipoSelecionado === "saida" && valorAtual > limite;
        budgetBox.classList.toggle("ultrapassou", ultrapassou);
        alertaLimiteEl.hidden = !ultrapassou;
    }

    // =========================
    // VALIDAÇÃO DO FORMULÁRIO
    // =========================

    function definirErroCampo(input, elementoErroId, mensagem) {
        const erroEl = document.getElementById(elementoErroId);
        if (mensagem) {
            input.classList.add("invalido");
            erroEl.textContent = mensagem;
            return false;
        } else {
            input.classList.remove("invalido");
            erroEl.textContent = "";
            return true;
        }
    }

    function validarFormulario() {
        const descValida = definirErroCampo(
            inputDescricao,
            "erro-descricao",
            inputDescricao.value.trim().length < 2 ? "Informe uma descrição com pelo menos 2 caracteres." : ""
        );

        const valorNumerico = parseFloat(inputValor.value);
        const valorValido = definirErroCampo(
            inputValor,
            "erro-valor",
            isNaN(valorNumerico) || valorNumerico <= 0 ? "Digite um valor maior que R$ 0,00." : ""
        );

        const dataValida = definirErroCampo(
            inputData,
            "erro-data",
            !inputData.value ? "Selecione uma data válida." : ""
        );

        const catValida = definirErroCampo(
            selectCategoria,
            "erro-categoria",
            !selectCategoria.value ? "Escolha uma categoria." : ""
        );

        return descValida && valorValido && dataValida && catValida;
    }

    // =========================
    // EVENTOS DE INTERAÇÃO 
    // =========================

    selectGasto.addEventListener("change", () => {
        selecionarGasto(selectGasto.value);
        feedbackBanner.hidden = true;
    });

    radiosTipo.forEach(radio => {
        radio.addEventListener("change", () => {
            radiosTipo.forEach(r => {
                r.closest(".type-option").classList.toggle("selected", r.checked);
            });
            atualizarEstiloQuantia();
            atualizarExibicaoLimite();
        });
    });

    inputValor.addEventListener("input", () => {
        atualizarEstiloQuantia();
        atualizarExibicaoLimite();
        if (inputValor.classList.contains("invalido")) validarFormulario();
    });

    inputDescricao.addEventListener("input", () => {
        if (inputDescricao.classList.contains("invalido")) validarFormulario();
    });

    btnEditarLimite.addEventListener("click", () => {
        const limiteAtual = obterLimiteMensal();
        const novoLimiteStr = prompt("Digite o novo limite mensal (R$):", limiteAtual.toFixed(2));

        if (novoLimiteStr === null) return;

        const novoLimite = parseFloat(novoLimiteStr.replace(",", "."));
        if (isNaN(novoLimite) || novoLimite <= 0) {
            exibirFeedback("Valor de limite inválido. Informe um número maior que zero.", "erro");
            return;
        }

        localStorage.setItem(STORAGE_KEY_LIMITE, novoLimite.toFixed(2));
        atualizarExibicaoLimite();
        exibirFeedback(`Limite mensal atualizado para ${formatarMoeda(novoLimite)}.`, "sucesso");
    });

    btnCancelar.addEventListener("click", () => {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            window.location.href = "lista-gastos.html";
        }
    });

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!gastoId) {
            exibirFeedback("Selecione um lançamento para editar.", "erro");
            return;
        }

        if (!validarFormulario()) {
            exibirFeedback("Corrija os campos destacados antes de salvar.", "erro");
            return;
        }

        const tipoSelecionado = document.querySelector('input[name="tipo"]:checked').value;
        const dadosAtualizados = {
            descricao: inputDescricao.value.trim(),
            categoriaId: Number(selectCategoria.value),
            valor: Math.abs(parseFloat(inputValor.value)),
            data: inputData.value,
            tipo: tipoSelecionado
        };

        try {
            const resposta = await fetch(`${API}/gastos/${encodeURIComponent(gastoId)}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(dadosAtualizados)
            });

            if (!resposta.ok) {
                throw new Error(`A API retornou o status ${resposta.status}.`);
            }

            exibirFeedback("Alterações salvas com sucesso! Redirecionando...", "sucesso");
            setTimeout(() => {
                window.location.href = "lista-gastos.html";
            }, 1200);
        } catch (erro) {
            console.error("Erro ao salvar as alterações:", erro);
            exibirFeedback("Não foi possível salvar as alterações. Tente novamente.", "erro");
        }
    });

    // Inicialização
    inicializarMenuLateral();
    inicializarTema();
    form.hidden = true;
    carregarDados();
    atualizarEstiloQuantia();
    atualizarExibicaoLimite();
});