const API_URL = (location.hostname == 'localhost' || location.hostname == '127.0.0.1' ? 'http://localhost:3000' : '/api') + '/categorias';

// Referências aos elementos do DOM
const selectEditar = document.getElementById('select-editar');
const inputEditarNome = document.getElementById('input-editar-nome');
const btnSalvar = document.getElementById('btn-salvar');

const selectExcluir = document.getElementById('select-excluir');
const btnExcluir = document.getElementById('btn-excluir');

const inputNovaCategoria = document.getElementById('input-nova-categoria');
const btnAdicionar = document.getElementById('btn-adicionar');

async function carregarCategorias() {
    try {
        const resposta = await fetch(API_URL);
        const categorias = await resposta.json();

        const opcaoPadrao = '<option value="">Selecione uma categoria...</option>';
        selectEditar.innerHTML = opcaoPadrao;
        selectExcluir.innerHTML = opcaoPadrao;

        categorias.forEach(cat => {
            const option1 = document.createElement('option');
            option1.value = cat.id; 
            option1.textContent = cat.nome; 
            selectEditar.appendChild(option1);

            const option2 = document.createElement('option');
            option2.value = cat.id;
            option2.textContent = cat.nome;
            selectExcluir.appendChild(option2);
        });
    } catch (erro) {
        console.error('Erro ao carregar as categorias:', erro);
    }
}

// Adicionar nova categoria

btnAdicionar.addEventListener('click', async () => {
    const nome = inputNovaCategoria.value.trim();
    if (!nome) return alert('Digite o nome da categoria!');

    try {
        const respostaDb = await fetch(API_URL);
        const categorias = await respostaDb.json();
        const maiorId = categorias.reduce((max, cat) => Math.max(max, Number(cat.id) || 0), 0);
        const proximoId = maiorId + 1;

        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                id: proximoId,
                nome: nome 
            })
        });
        
        inputNovaCategoria.value = ''; 
        carregarCategorias(); 
        alert('Categoria adicionada com sucesso!');
    } catch (erro) {
        console.error('Erro ao adicionar categoria:', erro);
    }
});

// Editar categoria

btnSalvar.addEventListener('click', async () => {
    const id = selectEditar.value;
    const novoNome = inputEditarNome.value.trim();

    if (!id) return alert('Selecione uma categoria para editar!');
    if (!novoNome) return alert('Digite o novo nome da categoria!');

    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome: novoNome })
        });
        
        inputEditarNome.value = ''; 
        carregarCategorias(); 
        alert('Categoria atualizada com sucesso!');
    } catch (erro) {
        console.error('Erro ao editar categoria:', erro);
    }
});

// Excluir categoria

btnExcluir.addEventListener('click', async () => {
    const id = selectExcluir.value;

    if (!id) return alert('Selecione uma categoria para excluir!');

    const confirmacao = confirm('Tem certeza que deseja excluir esta categoria?');
    if (!confirmacao) return;

    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        carregarCategorias(); 
        alert('Categoria excluída com sucesso!');
    } catch (erro) {
        console.error('Erro ao excluir categoria:', erro);
    }
});

// MODO ESCURO - MEUS GASTOS

const botaoTema = document.getElementById("botao-tema");

// Recupera o tema salvo
const temaSalvo = localStorage.getItem("temaMeusGastos");

if (temaSalvo === "escuro") {
  document.body.classList.add("modo-escuro");
}

// Atualiza o texto do botão
function atualizarTextoBotao() {
  if (!botaoTema) return;

  if (document.body.classList.contains("modo-escuro")) {
    botaoTema.textContent = "Ativar modo claro";
  } else {
    botaoTema.textContent = "Ativar modo escuro";
  }
}

atualizarTextoBotao();

// Alterna entre modo claro e escuro
if (botaoTema) {
  botaoTema.addEventListener("click", function () {
    const modoEscuroAtivo =
      document.body.classList.toggle("modo-escuro");

    localStorage.setItem(
      "temaMeusGastos",
      modoEscuroAtivo ? "escuro" : "claro"
    );

    atualizarTextoBotao();
  });
}

// Inicializa a página carregando as categorias nos selects
document.addEventListener('DOMContentLoaded', carregarCategorias);