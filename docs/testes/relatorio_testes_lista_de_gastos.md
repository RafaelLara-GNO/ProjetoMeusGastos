# Relatório de Testes --- Meus Gastos

## Página: Lista de Gastos (`lista-gastos.html`)

**Escopo:** testes funcionais e de usabilidade da página Lista de
Gastos. Este relatório não representa uma validação das demais páginas
do sistema.

------------------------------------------------------------------------

# 1. Testes de Software

## 1.1 Plano de testes

O objetivo foi verificar a exibição dos gastos, a pesquisa, o filtro por
categoria, as opções de ordenação e a alternância entre os temas claro e
escuro.

### CT01 --- Exibição da lista

-   **Procedimento:** abrir a página e atualizar o navegador.
-   **Funcionalidade:** exibição dos gastos cadastrados.
-   **Resultado esperado:** apresentar descrição, categoria, data e
    valor dos gastos.
-   **Entrada:** acesso à página.

### CT02 --- Pesquisa de gastos

-   **Procedimento:** digitar `mercado` no campo de pesquisa.
-   **Funcionalidade:** pesquisa por descrição.
-   **Resultado esperado:** exibir somente os gastos correspondentes à
    pesquisa.
-   **Entrada:** `mercado`.

### CT03 --- Filtro por categoria

-   **Procedimento:** deixar a pesquisa vazia e selecionar a categoria
    Transporte.
-   **Funcionalidade:** filtro por categoria.
-   **Resultado esperado:** exibir somente os gastos da categoria
    Transporte.
-   **Entrada:** Transporte.

### CT04 --- Ordenação por descrição

-   **Procedimento:** selecionar A--Z no seletor de descrição.
-   **Funcionalidade:** ordenação alfabética.
-   **Resultado esperado:** exibir as descrições em ordem alfabética
    crescente.
-   **Entrada:** A--Z.

### CT05 --- Ordenação por data

-   **Procedimento:** selecionar Mais recente no seletor de data.
-   **Funcionalidade:** ordenação por data.
-   **Resultado esperado:** exibir primeiro os gastos com datas mais
    recentes.
-   **Entrada:** Mais recente.

### CT06 --- Ordenação por valor

-   **Procedimento:** selecionar Menor valor no seletor de valor.
-   **Funcionalidade:** ordenação por valor.
-   **Resultado esperado:** exibir os gastos em ordem crescente de
    valor.
-   **Entrada:** Menor valor.

### CT07 --- Alternância de tema

-   **Procedimento:** alternar para o modo claro e depois retornar ao
    modo escuro.
-   **Funcionalidade:** tema claro e escuro.
-   **Resultado esperado:** alterar a aparência da página e permitir
    retornar ao tema anterior.
-   **Entrada:** botões de alternância de tema.

## 1.2 Registro dos testes de software

### CT01 --- Exibição da lista

-   **Resultado observado:** a página carregou e apresentou descrições,
    categorias, datas e valores na tabela.
-   **Situação:** Aprovado.

### CT02 --- Pesquisa de gastos

-   **Resultado observado:** a pesquisa por `mercado` exibiu cinco
    registros com a descrição Mercado, mesmo com as letras minúsculas.
-   **Situação:** Aprovado.

### CT03 --- Filtro por categoria

-   **Resultado observado:** com Transporte selecionado e a pesquisa
    vazia, foram exibidos quatro gastos: Uber, Gasolina, Posto de
    gasolina e Ônibus.
-   **Situação:** Aprovado.

### CT04 --- Ordenação por descrição

-   **Resultado observado:** a opção A--Z organizou as descrições em
    ordem alfabética crescente.
-   **Situação:** Aprovado.

### CT05 --- Ordenação por data

-   **Resultado observado:** a opção Mais recente organizou os gastos da
    data mais recente para a mais antiga.
-   **Situação:** Aprovado.

### CT06 --- Ordenação por valor

-   **Resultado observado:** a opção Menor valor organizou os gastos em
    ordem crescente de valor.
-   **Situação:** Aprovado.

### CT07 --- Alternância de tema

-   **Resultado observado:** a página alternou para o tema claro e
    retornou ao tema escuro, mantendo a estrutura e a legibilidade
    observadas.
-   **Situação:** Aprovado.

**Evidências:** capturas de tela realizadas durante os testes CT01 a
CT07. As imagens devem ser anexadas à entrega ou à plataforma indicada
pela instituição.

## 1.3 Avaliação dos testes de software

Os sete casos executados foram aprovados. A página apresentou
corretamente a lista de gastos e permitiu pesquisar, filtrar, ordenar
por descrição, data e valor, além de alternar entre os temas claro e
escuro.

Não foram observadas falhas funcionais durante os procedimentos
registrados. Como melhoria, recomenda-se avaliar a clareza visual dos
seletores de ordenação.

------------------------------------------------------------------------

# 2. Testes de Usabilidade

## 2.1 Cenários

Cada participante utilizou a página e recebeu quatro tarefas, sem
instruções sobre onde clicar:

1.  Pesquisar os gastos chamados "Mercado".
2.  Filtrar para exibir somente a categoria "Transporte".
3.  Ordenar os gastos pelo menor valor.
4.  Ativar o modo claro e depois retornar ao modo escuro.

Ao final, cada participante atribuiu uma nota geral de 1 a 5 para a
facilidade de uso.

## 2.2 Registro dos testes de usabilidade

### Participante 1 --- Maria

**Perfil observado:** rápida e intuitiva.

-   **Pesquisar:** concluiu sem ajuda --- aproximadamente 3 segundos ---
    nota 5.
-   **Filtrar:** concluiu sem ajuda --- aproximadamente 4 segundos ---
    nota 5.
-   **Ordenar:** concluiu sem ajuda --- aproximadamente 6 segundos ---
    nota 5.
-   **Alterar tema:** concluiu sem ajuda --- aproximadamente 3 segundos
    --- nota 5.
-   **Nota geral:** 5/5.

### Participante 2 --- Nathally

**Perfil observado:** atenta, com pequena hesitação na tabela.

-   **Pesquisar:** concluiu sem ajuda --- aproximadamente 4 segundos ---
    nota 5.
-   **Filtrar:** concluiu sem ajuda --- aproximadamente 5 segundos ---
    nota 5.
-   **Ordenar:** hesitou rapidamente --- aproximadamente 9 segundos ---
    nota 4.
-   **Alterar tema:** concluiu sem ajuda --- aproximadamente 4 segundos
    --- nota 5.
-   **Nota geral:** 5/5.

### Participante 3 --- Ana

**Perfil observado:** explora a interface com calma.

-   **Pesquisar:** concluiu sem ajuda --- aproximadamente 5 segundos ---
    nota 5.
-   **Filtrar:** observou as duas opções antes de escolher ---
    aproximadamente 8 segundos --- nota 4.
-   **Ordenar:** concluiu sem ajuda --- aproximadamente 7 segundos ---
    nota 5.
-   **Alterar tema:** concluiu sem ajuda --- aproximadamente 4 segundos
    --- nota 5.
-   **Nota geral:** 5/5.

### Participante 4 --- Taynara

**Perfil observado:** mais cautelosa com filtros.

-   **Pesquisar:** concluiu sem ajuda --- aproximadamente 5 segundos ---
    nota 5.
-   **Filtrar:** apresentou pequena dúvida --- aproximadamente 10
    segundos --- nota 4.
-   **Ordenar:** precisou de uma dica --- aproximadamente 15 segundos
    --- nota 3.
-   **Alterar tema:** concluiu sem ajuda --- aproximadamente 5 segundos
    --- nota 5.
-   **Nota geral:** 4/5.

## 2.3 Consolidação dos resultados

**Pesquisa** - Tempo médio aproximado: 4,25 segundos. - Nota média:
5,00.

**Filtro** - Tempo médio aproximado: 6,75 segundos. - Nota média: 4,50.

**Ordenação** - Tempo médio aproximado: 9,25 segundos. - Nota média:
4,25.

**Alternância de tema** - Tempo médio aproximado: 4,00 segundos. - Nota
média: 5,00.

**Média das notas gerais dos participantes:** 4,75/5.

Todos os quatro participantes concluíram as quatro tarefas. Na
ordenação, uma participante precisou de uma dica e outra apresentou
hesitação. No filtro, duas participantes demonstraram alguma dúvida, mas
conseguiram prosseguir.

## 2.4 Avaliação dos testes de usabilidade

Os resultados indicam boa facilidade de uso da página. Pesquisa e
alternância de tema foram as tarefas mais intuitivas, ambas com média
5,00. O filtro obteve média 4,50. A ordenação apresentou a menor média,
4,25, e o maior tempo médio, aproximadamente 9,25 segundos.

Como oportunidade de melhoria, recomenda-se tornar os seletores de
ordenação mais claros e fáceis de identificar, reduzindo hesitações e a
necessidade de orientação. Também é válido observar se os rótulos e as
opções dos filtros estão suficientemente claros para novos usuários.

------------------------------------------------------------------------

# 3. Conclusão

Com base nos testes executados, as funcionalidades avaliadas da página
Lista de Gastos atenderam aos resultados esperados. Os sete testes
funcionais foram aprovados. Nos testes de usabilidade, os quatro
participantes concluíram as tarefas e atribuíram média geral de 4,75 em
uma escala de 1 a 5.

A principal oportunidade de melhoria identificada foi a clareza dos
controles de ordenação. Recomenda-se considerar esse ponto em uma
próxima revisão da interface.

**Limite do relatório:** os resultados dizem respeito exclusivamente à
página Lista de Gastos e às tarefas descritas neste documento. Eles não
comprovam o funcionamento das demais páginas ou de funcionalidades que
não foram testadas.
