# Projeto de Interface

Visão geral da interação do usuário pelas telas do sistema e protótipo interativo das telas com as funcionalidades que fazem parte do sistema (wireframes).

Apresente as principais interfaces da plataforma. Discuta como ela foi elaborada de forma a atender os requisitos funcionais, não funcionais e histórias de usuário abordados nas <a href="2-Especificação do Projeto.md"> Documentação de Especificação</a>.

## User Flow

![User Flow](img/userflow.png)


O fluxo inicia na **Página inicial**, onde o usuário pode cadastrar um gasto ou definir um limite mensal.

Ao cadastrar um gasto, o usuário é direcionado para o **Formulário do gasto**, podendo salvar o gasto e acessar a **Lista de gastos**, ou criar uma nova categoria pela **Tela de categorias**.

Na **Lista de gastos**, é possível visualizar o resumo do mês ou selecionar um gasto para realizar alterações ou exclusão.

O usuário também pode acessar a **Tela de limite mensal** para editar seu limite e a **Tela de categorias** para alterar ou salvar categorias.

Por meio do **Resumo do mês**, o usuário pode acompanhar o limite e as categorias cadastradas, além de filtrar as informações por período ou categoria.

Dessa forma, o User Flow representa os principais caminhos de navegação e ações disponíveis para o usuário dentro do sistema.

> **Links Úteis**:
> - [User Flow: O Quê É e Como Fazer?](https://medium.com/7bits/fluxo-de-usu%C3%A1rio-user-flow-o-que-%C3%A9-como-fazer-79d965872534)
> - [User Flow vs Site Maps](http://designr.com.br/sitemap-e-user-flow-quais-as-diferencas-e-quando-usar-cada-um/)
> - [Top 25 User Flow Tools & Templates for Smooth](https://www.mockplus.com/blog/post/user-flow-tools)

## Wireframes

São protótipos usados em design de interface para sugerir a estrutura de um site web e seu relacionamentos entre suas páginas. Um wireframe web é uma ilustração semelhante do layout de elementos fundamentais na interface e é fundamental sempre relacionar cada wireframe com o(s) requisito(s) que ele atende.

Segue o link do projeto no figma para visualização das demais telas disponíveis: https://www.figma.com/design/88ynGG6x8E9ErVTZ0s7VD6/MEUS-GASTOS_WIREFRAME_DESKTOP?node-id=1-2&t=9wTJ7lshAbmVcE9A-1

### Página Inicial

![Página Inicial](img/home.png)

**Funcionalidades:**
- Exibir uma visão geral dos gastos do usuário no período atual.
- Disponibilizar acesso ao cadastro de um novo gasto.
- Permitir acessar a lista de gastos, o resumo mensal, o ajuste de limite e as categorias.
- Apresentar informações que ajudem o usuário a acompanhar sua situação financeira.

**Requisitos relacionados:** RF-06, RF-11 e RF-12.

### Formulário de Gastos

![Formulário de Gastos](img/formulariogastos.png)

**Funcionalidades:**
- Permitir cadastrar um gasto informando descrição, valor, categoria e data.
- Permitir selecionar uma categoria cadastrada.
- Disponibilizar acesso à tela de categorias para cadastrar uma nova categoria, quando necessário.
- Validar as informações obrigatórias antes de salvar o gasto.
- Salvar o registro e permitir que ele seja consultado na lista de gastos.

**Requisitos relacionados:** RF-01, RF-07 e RF-09.

### Lista de Gastos

![Lista de Gastos](img/listasdegastos.png)

**Funcionalidades:**
- Exibir os gastos cadastrados, organizados por data.
- Permitir pesquisar gastos pela descrição.
- Permitir filtrar os registros por categoria e período.
- Permitir selecionar um gasto para edição ou exclusão.
- Disponibilizar acesso ao resumo mensal.

**Requisitos relacionados:** RF-02, RF-03, RF-04, RF-05, RF-07 e RF-08.

### Resumo do Mês

![Resumo do Mês](img/resumomensal.png)

**Funcionalidades:**
- Exibir uma visão consolidada dos gastos do período selecionado.
- Apresentar a distribuição das despesas por categoria.
- Permitir filtrar as informações por período e categoria.
- Exibir o limite mensal definido, o valor utilizado e o valor ainda disponível.
- Ajudar o usuário a identificar as categorias que representam a maior parte das despesas.

**Requisitos relacionados:** RF-05, RF-06, RF-10, RF-11 e RF-12.

### Ajuste de Limite

![Ajuste de Limite](img/ajustelimite.png)

**Funcionalidades:**
- Permitir definir um valor máximo de gastos para o mês.
- Exibir o limite mensal atual, quando já estiver definido.
- Permitir alterar e salvar o limite mensal.
- Apresentar o valor já gasto e o saldo disponível, conforme os gastos registrados.

**Requisitos relacionados:** RF-11 e RF-12.

### Categorias

![Categorias](img/categorias.png)

**Funcionalidades:**
- Exibir as categorias cadastradas.
- Permitir criar categorias para organizar os gastos.
- Permitir alterar as categorias, conforme previsto no fluxo da aplicação.
- Disponibilizar as categorias cadastradas para seleção no formulário de gastos.

**Requisitos relacionados:** RF-09.

### Editar/Excluir Gastos

![Editar/Excluir Gastos](img/editar-excluirgastos.png)

**Funcionalidades:**
- Exibir os dados do gasto selecionado.
- Permitir alterar a descrição, o valor, a categoria e a data do gasto.
- Permitir salvar as alterações realizadas.
- Permitir excluir um gasto cadastrado.
- Atualizar a lista e os valores do resumo mensal após a alteração ou exclusão.

**Requisitos relacionados:** RF-03, RF-04 e RF-07.

### Wireframe Mobile

![Wireframe Mobile](img/wireframe_mobile.png)

## Links Úteis

- [Protótipos vs. Wireframes](https://www.nngroup.com/videos/prototypes-vs-wireframes-ux-projects/)
- [Ferramentas de Wireframes](https://rockcontent.com/blog/wireframes/)
- [MarvelApp](https://marvelapp.com/developers/documentation/tutorials/)
- [Figma](https://www.figma.com/)
- [Adobe XD](https://www.adobe.com/br/products/xd.html)
- [Axure](https://www.axure.com/edu) (Licença Educacional)
- [InvisionApp](https://www.invisionapp.com/) (Licença Educacional)
