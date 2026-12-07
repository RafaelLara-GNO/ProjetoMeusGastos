// MENU LATERAL + MODO ESCURO (padrão do grupo)
document.addEventListener("DOMContentLoaded", function () {
    const abrirMenu = document.getElementById("abrirMenu");
    const fecharMenu = document.getElementById("fecharMenu");
    const fundoMenu = document.getElementById("fundoMenu");
    const botaoTema = document.getElementById("botao-tema");
    const celular = window.matchMedia("(max-width: 650px)");

    // ----- Menu -----
    function definirMenu(aberto) {
        document.body.classList.toggle("menu-fechado", !aberto);
        if (abrirMenu) abrirMenu.setAttribute("aria-expanded", aberto);
        try { localStorage.setItem("menuAberto", aberto); } catch (e) {}
    }

    if (abrirMenu && fecharMenu) {
        let salvo = null;
        try { salvo = localStorage.getItem("menuAberto"); } catch (e) {}
        definirMenu(celular.matches ? false : salvo !== "false");

        abrirMenu.addEventListener("click", function () {
            definirMenu(document.body.classList.contains("menu-fechado"));
        });
        fecharMenu.addEventListener("click", function () { definirMenu(false); });
        if (fundoMenu) fundoMenu.addEventListener("click", function () { definirMenu(false); });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && celular.matches) definirMenu(false);
        });
    }

    // ----- Modo escuro -----
    function aplicarTema(escuro) {
        document.body.classList.toggle("modo-escuro", escuro);
        if (botaoTema) {
            botaoTema.textContent = escuro ? "Ativar modo claro" : "Ativar modo escuro";
        }
    }

    let tema = null;
    try { tema = localStorage.getItem("temaMeusGastos"); } catch (e) {}
    aplicarTema(tema === "escuro");

    if (botaoTema) {
        botaoTema.addEventListener("click", function () {
            const escuro = !document.body.classList.contains("modo-escuro");
            aplicarTema(escuro);
            try { localStorage.setItem("temaMeusGastos", escuro ? "escuro" : "claro"); } catch (e) {}
        });
    }
});