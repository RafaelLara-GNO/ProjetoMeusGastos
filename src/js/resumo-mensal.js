// Dados que vêm do db.json
let gastos = [];
let limites = [];
let categorias = [];

// Quantos gastos aparecem na lista (aumenta de 3 em 3 no "Ver mais")
let quantidade = 3;

// Guarda o gráfico atual para poder apagar antes de desenhar outro
let grafico = null;

const filtroCategoria = document.getElementById("categoria");
const filtroPeriodo = document.getElementById("periodo");
const nomesMes = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
const coresCategorias = ["#2E7D32", "#66BB6A", "#1565C0", "#F9A825", "#8E24AA", "#EF6C00", "#00838F", "#C62828", "#616161"];

// Busca os dados no json-server e monta a página
async function iniciar() {
    try {
        categorias = await carregarCategorias(filtroCategoria, true);
        gastos = await buscar("gastos");
        limites = await buscar("limites");
    } catch (erro) {
        document.getElementById("lista").innerHTML = '<p class="aviso">Não foi possível carregar os dados. Verifique se o json-server está rodando.</p>';
        return;
    }

    // Ordena do gasto mais novo para o mais antigo
    gastos.sort(function (a, b) {
        if (a.data < b.data) {
            return 1;
        } else {
            return -1;
        }
    });

    // Monta a lista de meses que têm gastos, sem repetir
    const meses = [];
    gastos.forEach(function (gasto) {
        const mes = pegarMes(gasto.data);
        if (!meses.includes(mes)) {
            meses.push(mes);
        }
    });

    filtroPeriodo.innerHTML = "";
    meses.forEach(function (mes) {
        filtroPeriodo.innerHTML += '<option value="' + mes + '">' + nomeDoMes(mes) + '</option>';
    });

    atualizar();
}

// Transforma "2026-09-15" em "2026-09"
function pegarMes(data) {
    return data.slice(0, 7);
}

// Transforma "2026-09" em "Set/2026"
function nomeDoMes(mes) {
    const partes = mes.split("-");
    return nomesMes[partes[1] - 1] + "/" + partes[0];
}

// Diz se o gasto é da categoria escolhida no filtro
function mesmaCategoria(gasto) {
    return filtroCategoria.value == "todas" || gasto.categoriaId == filtroCategoria.value;
}

// Gastos (saídas) do mês e da categoria escolhidos
function gastosFiltrados() {
    return gastos.filter(function (gasto) {
        return pegarMes(gasto.data) == filtroPeriodo.value && mesmaCategoria(gasto) && gasto.tipo == "saida";
    });
}

// Atualiza os cards, a lista e o gráfico sempre que um filtro muda
function atualizar() {
    const lista = gastosFiltrados();
    const total = lista.reduce(function (soma, gasto) { return soma + gasto.valor; }, 0);
    const limiteDoMes = limites.find(function (limite) { return limite.mes == filtroPeriodo.value; });

    document.getElementById("totalGasto").textContent = formatarValor(total);

    const disponivel = document.getElementById("disponivel");
    if (limiteDoMes) {
        const sobra = limiteDoMes.valor - total;
        document.getElementById("limiteMes").textContent = formatarValor(limiteDoMes.valor);
        disponivel.textContent = formatarValor(sobra);

        // Fica vermelho se passou do limite
        if (sobra < 0) {
            disponivel.className = "vermelho";
        } else {
            disponivel.className = "verde";
        }
    } else {
        document.getElementById("limiteMes").textContent = "Não definido";
        disponivel.textContent = "-";
        disponivel.className = "";
    }

    mostrarLista(lista);
    mostrarGrafico();
}

// Mostra os gastos na lista, de acordo com a quantidade
function mostrarLista(lista) {
    const div = document.getElementById("lista");
    div.innerHTML = "";

    if (lista.length == 0) {
        div.innerHTML = '<p class="aviso">Nenhum gasto encontrado nesse período.</p>';
    }

    lista.slice(0, quantidade).forEach(function (gasto) {
        div.innerHTML +=
            '<div class="row item">' +
            '<div class="col-2">' + formatarData(gasto.data) + '</div>' +
            '<div class="col-6"><div class="caixa">' + gasto.descricao.toUpperCase() + '</div></div>' +
            '<div class="col-4"><div class="caixa">' + formatarValor(gasto.valor) + '</div></div>' +
            '</div>';
    });

    // O botão "Ver mais" só aparece se ainda tiver gasto escondido
    const botao = document.getElementById("btnVerMais");
    if (lista.length > quantidade) {
        botao.style.display = "inline-block";
    } else {
        botao.style.display = "none";
    }
}

// Total gasto em cada categoria no mês escolhido
function dadosPorCategoria() {
    const nomes = [];
    const valores = [];
    const cores = [];

    categorias.forEach(function (categoria, i) {
        let soma = 0;
        gastos.forEach(function (gasto) {
            if (gasto.tipo == "saida" && gasto.categoriaId == categoria.id && mesmaCategoria(gasto) && pegarMes(gasto.data) == filtroPeriodo.value) {
                soma += gasto.valor;
            }
        });

        // Só entra no gráfico a categoria que teve gasto
        if (soma > 0) {
            nomes.push(categoria.nome);
            valores.push(soma);
            cores.push(coresCategorias[i % coresCategorias.length]);
        }
    });

    return { nomes: nomes, valores: valores, cores: cores };
}

// Troca o gráfico por uma mensagem quando não tem gasto para mostrar
function mostrarAviso(mensagem) {
    const canvas = document.getElementById("graficoGastos");
    const aviso = document.getElementById("avisoGrafico");

    if (mensagem) {
        if (grafico) {
            grafico.destroy();
            grafico = null;
        }
        canvas.style.display = "none";
        aviso.textContent = mensagem;
        aviso.style.display = "flex";
        return true;
    }

    canvas.style.display = "block";
    aviso.style.display = "none";
    return false;
}

// Desenha o gráfico de pizza com o Chart.js
function mostrarGrafico() {
    const dados = dadosPorCategoria();
    document.getElementById("tituloGrafico").textContent = "Gastos por categoria em " + nomeDoMes(filtroPeriodo.value);

    let mensagem = "";
    if (dados.valores.length == 0) {
        if (filtroCategoria.value == "todas") {
            mensagem = "Não foi registrado nenhum gasto nesse mês";
        } else {
            mensagem = "Não foi registrado nenhum gasto nessa categoria";
        }
    }
    if (mostrarAviso(mensagem)) {
        return;
    }

    const config = {
        type: "pie",
        data: {
            labels: dados.nomes,
            datasets: [{
                data: dados.valores,
                backgroundColor: dados.cores,
                borderColor: corDoTema("--fundo-principal"),
                borderWidth: 2
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "right",
                    onClick: function () {},
                    labels: { font: { family: "Poppins" }, boxWidth: 12, color: corDoTema("--texto-principal") }
                },
                tooltip: {
                    callbacks: {
                        // Mostra o valor e a porcentagem ao passar o mouse
                        label: function (item) {
                            const total = item.dataset.data.reduce(function (soma, valor) { return soma + valor; }, 0);
                            const porcentagem = ((item.raw / total) * 100).toFixed(1);
                            return item.label + ": " + formatarValor(item.raw) + " (" + porcentagem + "%)";
                        }
                    }
                }
            }
        }
    };

    // Apaga o gráfico antigo antes de desenhar o novo
    if (grafico) {
        grafico.destroy();
    }
    grafico = new Chart(document.getElementById("graficoGastos"), config);
}

document.getElementById("btnVerMais").addEventListener("click", function () {
    quantidade += 3;
    atualizar();
});

// Quando muda um filtro, a lista volta a mostrar só 3 gastos
filtroCategoria.addEventListener("change", function () {
    quantidade = 3;
    atualizar();
});

filtroPeriodo.addEventListener("change", function () {
    quantidade = 3;
    atualizar();
});

// Modo escuro: coloca ou tira a classe "modo-escuro" do body
const botaoTema = document.getElementById("botao-tema");

// Pega a cor que está no CSS (muda quando o modo escuro está ligado)
function corDoTema(variavel) {
    return getComputedStyle(document.body).getPropertyValue(variavel).trim();
}

function aplicarTema(escuro) {
    if (escuro) {
        document.body.classList.add("modo-escuro");
        botaoTema.textContent = "Ativar modo claro";
    } else {
        document.body.classList.remove("modo-escuro");
        botaoTema.textContent = "Ativar modo escuro";
    }
}

// Lembra a escolha quando a página é aberta de novo (mesmo nome do padrao.js)
aplicarTema(localStorage.getItem("temaMeusGastos") == "escuro");

botaoTema.addEventListener("click", function () {
    const escuro = !document.body.classList.contains("modo-escuro");
    aplicarTema(escuro);
    if (escuro) {
        localStorage.setItem("temaMeusGastos", "escuro");
    } else {
        localStorage.setItem("temaMeusGastos", "claro");
    }

    // Redesenha o gráfico com as cores novas
    if (filtroPeriodo.value) {
        mostrarGrafico();
    }
});

iniciar();
