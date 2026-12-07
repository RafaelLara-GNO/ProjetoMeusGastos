# Instruções de utilização

## Instalação do Site

O site é feito em HTML, CSS e JavaScript. Os dados ficam no arquivo `src/data/db.json` e são lidos pelo **json-server**, que funciona como uma API local. Por isso o site precisa de dois programas rodando ao mesmo tempo:

| Programa | Porta | Para que serve |
|----------|-------|----------------|
| json-server | 3000 | Guarda e entrega os dados (gastos, categorias e limites) |
| Live Server | 5500 | Abre as páginas no navegador |

### O que precisa ter instalado

- [Node.js](https://nodejs.org/) (para usar o `npx`)
- [VS Code](https://code.visualstudio.com/) com a extensão **Live Server**

### Como rodar

1. Abrir a pasta do projeto no VS Code.
2. Abrir o terminal (Terminal > Novo Terminal) e entrar na pasta dos dados:
   ```
   cd src\data
   ```
3. Iniciar o json-server:
   ```
   npx json-server db.json --port 3000
   ```
   Deixar esse terminal aberto. Para conferir se funcionou, abrir `http://localhost:3000/gastos` no navegador: se aparecer a lista de gastos, está certo.
4. Clicar com o botão direito em um arquivo `.html` da pasta `src` e escolher **Open with Live Server**. O navegador abre sozinho.
5. Para parar o json-server, apertar `Ctrl + C` no terminal.

### Observações

- Se a página mostrar "Não foi possível carregar os dados", o json-server não está rodando.
- Abrir o arquivo `.html` com dois cliques (endereço `file://`) não funciona, porque o navegador bloqueia a busca dos dados. Tem que usar o Live Server.
- A explicação do que tem no `db.json` está em `src/data/db.txt`.
- Para usar os dados em uma página, colocar o `api.js` antes do JS da página:
  ```html
  <script src="../js/api.js"></script>
  <script src="../js/sua-pagina.js"></script>
  ```

## Site online (Render)

O site também fica hospedado no Render, que atualiza sozinho a cada `git push` na `main`.

Link: [https://meus-gastos-qax1.onrender.com](https://meus-gastos-qax1.onrender.com)

- No Render quem roda é o arquivo `server.js` (na raiz do projeto): ele mostra as páginas da pasta `src` e deixa a API em `/api/gastos`, `/api/categorias` e `/api/limites`.
- Os JS já escolhem sozinhos o endereço: no computador usam `http://localhost:3000` e no site online usam `/api`.
- No plano grátis, depois de 15 minutos sem uso o site "dorme" e a primeira vez que abre demora uns 50 segundos.
- O que for salvo no site online fica só na memória do Render. Quando ele reinicia, os dados voltam a ser os do `db.json`. Para mudar os dados de verdade, é só alterar o `db.json` e fazer o push.
- No computador continua igual: `npx json-server db.json --port 3000` dentro de `src\data` e o Live Server.

## Histórico de versões

### [0.1.0] - DD/MM/AAAA
#### Adicionado
- Adicionado ...