/*
    api.js - arquivo comum do grupo

    Pessoal, esse arquivo é o que liga as nossas páginas com o db.json.
    O db.json fica em src/data e é a nossa "API": usamos o json-server,
    que transforma o arquivo em rotas (/gastos, /categorias e /limites)
    e aceita GET, POST, PUT, PATCH e DELETE.

    Para rodar:
        1. Abrir o terminal na pasta src/data
        2. Rodar: npx json-server db.json --port 3000
        3. Abrir a página pelo Live Server do VS Code 

    Para usar na página de vocês, coloquem esse script ANTES do JS da página:
        <script src="../js/api.js"></script>
        <script src="../js/sua-pagina.js"></script>
*/

// isso pq para que depois que rodar o npx vai gerar essa url
// no site online (Vercel) a API fica em /api, por isso tem o if
let API = "http://localhost:3000";
if (location.hostname != "localhost" && location.hostname != "127.0.0.1") {
    API = "/api";
}

// Transforma 180 em "R$ 180,00"
function formatarValor(valor) {
    return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Transforma "2026-09-15" em "15/09"
function formatarData(data) {
    const partes = data.split("-");
    return partes[2] + "/" + partes[1];
}

// GET: buscar("gastos"), buscar("gastos/3") que é a mesma coisa de buscar gastos "id": 3, buscar("limites?mes=2026-09")
async function buscar(rota) {
    const resposta = await fetch(API + "/" + rota);
    return resposta.json();
}

// POST, PUT ou PATCH: enviar("gastos", "POST", gasto) cria um gasto novo
// enviar("gastos/3", "PUT", gasto) altera o gasto que tem "id": 3
// ex: hoje o id 3 é { "id": 3, "descricao": "Farmácia", "valor": 45.50, "categoriaId": 4, "data": "2026-06-20", "tipo": "saida" }
// se mandar o gasto com "valor": 50.00, a Farmácia passa a ter valor 50.00
async function enviar(rota, metodo, dados) {
    const resposta = await fetch(API + "/" + rota, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    });
    return resposta.json();
}

// DELETE: excluir("gastos/3") vai excluir tudo isso  "id": 3, "descricao": "Farmácia", "valor": 45.50, "categoriaId": 4, "data": "2026-06-20", "tipo": "saida"
async function excluir(rota) {
    await fetch(API + "/" + rota, { method: "DELETE" });
}

// Preenche um <select> com as categorias do JSON.
// Se comTodas for true, coloca a opção "Todas" no começo (bom para filtros).
async function carregarCategorias(select, comTodas) {
    const categorias = await buscar("categorias");
    select.innerHTML = comTodas ? '<option value="todas">Todas</option>' : "";
    categorias.forEach(function (c) {
        select.innerHTML += '<option value="' + c.id + '">' + c.nome + '</option>';
    });
    return categorias;
}
