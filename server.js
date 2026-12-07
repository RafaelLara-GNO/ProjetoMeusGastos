// Servidor do site online (Render)
// No computador a gente roda o json-server na mão (porta 3000) e o Live Server.
// No Render esse arquivo faz as duas coisas: mostra as páginas da pasta src
// e deixa a API em /api/gastos, /api/categorias e /api/limites

const jsonServer = require("json-server");
const path = require("path");
const db = require("./src/data/db.json");

const server = jsonServer.create();

// Usa uma cópia do db.json na memória (quando o Render reinicia, volta ao original)
const router = jsonServer.router(JSON.parse(JSON.stringify(db)));

// Mostra os arquivos da pasta src (html, css e js)
server.use(jsonServer.defaults({ static: path.join(__dirname, "src"), logger: false }));

// Abrir o site já leva para a página inicial
server.get("/", function (req, res) {
    res.redirect("/paginas/index.html");
});

server.use("/api", router);

// O Render escolhe a porta, no computador usa a 3000
const porta = process.env.PORT || 3000;
server.listen(porta, function () {
    console.log("Site rodando na porta " + porta);
});
