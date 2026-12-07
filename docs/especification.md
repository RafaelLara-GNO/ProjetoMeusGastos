# Especificações do Projeto

Definição do problema e ideia de solução a partir da perspectiva do usuário. É composta pela definição do  diagrama de personas, histórias de usuários, requisitos funcionais e não funcionais além das restrições do projeto.

Apresente uma visão geral do que será abordado nesta parte do documento, enumerando as técnicas e/ou ferramentas utilizadas para realizar a especificações do projeto.

Caso deseje atribuir uma imagem a sua persona, utilize o site https://thispersondoesnotexist.com/

## Perfis de usuário
## Perfis de Usuários

A partir do problema apresentado e das diferentes necessidades relacionadas ao acompanhamento das despesas pessoais, foram definidos os seguintes perfis de usuários:

| PERFIL | DESCRIÇÃO | NECESSIDADES |
|--------|-----------|-------------|
| **Pessoa com dificuldade de organização financeira** | Pessoa que não mantém um acompanhamento organizado das despesas realizadas ao longo do mês e possui dificuldade para identificar quanto e onde está gastando. | Registrar e consultar despesas, acompanhar o total gasto e manter os gastos organizados. |
| **Pessoa com orçamento mensal limitado** | Pessoa que precisa administrar suas despesas dentro de um valor disponível para o mês e acompanhar o orçamento para evitar ultrapassá-lo. | Definir um limite mensal, acompanhar o valor já utilizado e verificar quanto ainda está disponível. |
| **Pessoa que realiza controle financeiro frequente** | Pessoa que já acompanha suas despesas e necessita de informações mais detalhadas para compreender a distribuição dos gastos. | Categorizar, pesquisar e filtrar despesas e analisar os gastos por categoria e período. |


Enumere e detalhe as personas da sua solução. Para tanto, baseie-se tanto nos documentos disponibilizados na disciplina e/ou nos seguintes links:

> **Links Úteis**:
> - [Rock Content](https://rockcontent.com/blog/personas/)
> - [Hotmart](https://blog.hotmart.com/pt-br/como-criar-persona-negocio/)
> - [O que é persona?](https://resultadosdigitais.com.br/blog/persona-o-que-e/)
> - [Persona x Público-alvo](https://flammo.com.br/blog/persona-e-publico-alvo-qual-a-diferenca/)
> - [Mapa de Empatia](https://resultadosdigitais.com.br/blog/mapa-da-empatia/)
> - [Mapa de Stalkeholders](https://www.racecomunicacao.com.br/blog/como-fazer-o-mapeamento-de-stakeholders/)
>
Lembre-se que você deve ser enumerar e descrever precisamente e personalizada todos os clientes ideais que sua solução almeja.

## Histórias de Usuários

Com base na análise dos perfis de usuário forma identificadas as seguintes histórias de usuários:

## Histórias de Usuários

Com base na análise dos perfis identificados, foram definidas as seguintes histórias de usuários:

| EU COMO... `PERFIL` | QUERO/PRECISO... `FUNCIONALIDADE` | PARA... `MOTIVO/VALOR` |
|----------------------|-----------------------------------|-------------------------|
| Pessoa com dificuldade de organização financeira | Cadastrar um gasto informando descrição, valor, categoria e data | Manter minhas despesas registradas e organizadas |
| Pessoa com dificuldade de organização financeira | Visualizar meus gastos cadastrados | Acompanhar minhas despesas ao longo do mês |
| Pessoa com dificuldade de organização financeira | Excluir um gasto cadastrado | Remover registros inseridos por engano |
| Pessoa com dificuldade de organização financeira | Editar um gasto cadastrado | Corrigir informações registradas incorretamente |
| Pessoa com dificuldade de organização financeira | Pesquisar gastos pela descrição | Localizar uma despesa com maior facilidade |
| Pessoa que realiza controle financeiro frequente | Filtrar meus gastos por categoria e período | Analisar minhas despesas em diferentes categorias e períodos |
| Pessoa que realiza controle financeiro frequente | Visualizar uma visão geral dos meus gastos | Acompanhar minha situação financeira no período selecionado |
| Pessoa que realiza controle financeiro frequente | Criar categorias para meus gastos | Organizar minhas despesas de acordo com diferentes tipos de gastos |
| Pessoa que realiza controle financeiro frequente | Visualizar a distribuição dos gastos por categoria | Identificar quais categorias representam a maior parte das minhas despesas |
| Pessoa com orçamento mensal limitado | Definir um valor máximo de gastos para o mês | Controlar minhas despesas dentro do orçamento disponível |
| Pessoa com orçamento mensal limitado | Visualizar quanto do limite mensal já foi utilizado | Acompanhar quanto do meu orçamento já foi gasto |
| Pessoa com orçamento mensal limitado | Visualizar quanto ainda está disponível do limite mensal | Saber quanto ainda posso gastar durante o mês |

Apresente aqui as histórias de usuário que são relevantes para o projeto de sua solução. As Histórias de Usuário consistem em uma ferramenta poderosa para a compreensão e elicitação dos requisitos funcionais e não funcionais da sua aplicação. Se possível, agrupe as histórias de usuário por contexto, para facilitar consultas recorrentes à essa parte do documento.

> **Links Úteis**:
> - [Histórias de usuários com exemplos e template](https://www.atlassian.com/br/agile/project-management/user-stories)
> - [Como escrever boas histórias de usuário (User Stories)](https://medium.com/vertice/como-escrever-boas-users-stories-hist%C3%B3rias-de-usu%C3%A1rios-b29c75043fac)
> - [User Stories: requisitos que humanos entendem](https://www.luiztools.com.br/post/user-stories-descricao-de-requisitos-que-humanos-entendem/)
> - [Histórias de Usuários: mais exemplos](https://www.reqview.com/doc/user-stories-example.html)
> - [9 Common User Story Mistakes](https://airfocus.com/blog/user-story-mistakes/)

## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto.

### Requisitos Funcionais

|ID    | Descrição do Requisito  | Prioridade | 
|------|-----------------------------------------|----| 
| **RF-01** | O sistema deve permitir que o usuário cadastre um gasto informando descrição, valor, categoria e data. | Alta |
| **RF-02** | O sistema deve apresentar uma lista com os gastos cadastrados, organizados por data. | Alta |
| **RF-03** | O sistema deve permitir alterar as informações de um gasto já cadastrado. | Média |
| **RF-04** | O sistema deve permitir excluir um gasto cadastrado. | Média |
| **RF-05** | O sistema deve permitir filtrar os gastos por categoria e período. | Média |
| **RF-06** | O sistema deve apresentar ao usuário uma visão geral de seus gastos no período selecionado, exibindo informações consolidadas que permitam acompanhar sua situação financeira. | Alta |
| **RF-07** | O sistema deve salvar os gastos no armazenamento local do navegador e recuperá-los quando a aplicação for aberta novamente. | Alta |
| **RF-08** | O sistema deve permitir pesquisar gastos por meio da descrição informada pelo usuário. | Baixa |
| **RF-09** | O sistema deve permitir que o usuário crie categorias para organizar seus gastos. | Média |
| **RF-10** | O sistema deve apresentar uma análise detalhada da distribuição dos gastos entre as categorias cadastradas pelo usuário, permitindo identificar quais categorias representam a maior parcela das despesas. | Alta |
| **RF-11** | O sistema deve permitir que o usuário defina um valor máximo de gastos para o mês. | Média |
| **RF-12** | O sistema deve informar ao usuário quanto do limite mensal já foi utilizado e quanto ainda está disponível. | Média |


### Requisitos não Funcionais

|ID     | Descrição do Requisito  |Prioridade |
|-------|-------------------------|----|
| **RNF-01** | A aplicação deve possuir uma interface intuitiva, permitindo cadastrar e consultar gastos sem complexidade desnecessária. | Alta |
| **RNF-02** | A aplicação deve funcionar adequadamente em computadores e dispositivos móveis. | Alta |
| **RNF-03** | As operações de cadastro, consulta, edição e exclusão devem apresentar resposta rápida ao usuário. | Média |
| **RNF-04** | Os gastos devem permanecer disponíveis após o fechamento e reabertura do navegador, enquanto os dados locais não forem removidos. | Alta |
| **RNF-05** | A aplicação deve funcionar nos principais navegadores modernos, como Chrome, Firefox e Edge. | Média |
| **RNF-06** | O código deve ser organizado e estruturado de forma que novas funcionalidades possam ser adicionadas posteriormente. | Alta |

Com base nas Histórias de Usuário, enumere os requisitos da sua solução. Classifique esses requisitos em dois grupos:

- [Requisitos Funcionais
 (RF)](https://pt.wikipedia.org/wiki/Requisito_funcional):
 correspondem a uma funcionalidade que deve estar presente na
  plataforma (ex: cadastro de usuário).
- [Requisitos Não Funcionais
  (RNF)](https://pt.wikipedia.org/wiki/Requisito_n%C3%A3o_funcional):
  correspondem a uma característica técnica, seja de usabilidade,
  desempenho, confiabilidade, segurança ou outro (ex: suporte a
  dispositivos iOS e Android).
Lembre-se que cada requisito deve corresponder à uma e somente uma
característica alvo da sua solução. Além disso, certifique-se de que
todos os aspectos capturados nas Histórias de Usuário foram cobertos.

## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir.

|ID| Restrição                                             |
|--|-------------------------------------------------------|
|01| O projeto deverá ser entregue até o final do semestre |
|02| Não pode ser desenvolvido um módulo de backend        |


Enumere as restrições à sua solução. Lembre-se de que as restrições geralmente limitam a solução candidata.

> **Links Úteis**:
> - [O que são Requisitos Funcionais e Requisitos Não Funcionais?](https://codificar.com.br/requisitos-funcionais-nao-funcionais/)
> - [O que são requisitos funcionais e requisitos não funcionais?](https://analisederequisitos.com.br/requisitos-funcionais-e-requisitos-nao-funcionais-o-que-sao/)
