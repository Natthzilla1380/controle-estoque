const form = document.getElementById("produtoForm");
const listaProdutos = document.getElementById("listaProdutos");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", async (e) => {

  e.preventDefault();

  const produto = {
    nome: document.getElementById("nome").value,
    quantidade: document.getElementById("quantidade").value,
    preco: document.getElementById("preco").value,
    categoria: document.getElementById("categoria").value
  };

  await fetch("salvar.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(produto)
  });

  mensagem.innerHTML = "Produto cadastrado com sucesso!";

  form.reset();

  carregarProdutos();

});

async function carregarProdutos(){

  const resposta = await fetch("listar.php");

  const produtos = await resposta.json();

  listaProdutos.innerHTML = "";

  produtos.forEach((produto, index) => {

    listaProdutos.innerHTML += `
      <div class="card">

        <h3>${produto.nome}</h3>

        <p><strong>Quantidade:</strong> ${produto.quantidade}</p>

        <p><strong>Preço:</strong> R$ ${produto.preco}</p>

        <p><strong>Categoria:</strong> ${produto.categoria}</p>

        <button
          class="excluir"
          onclick="excluirProduto(${index})"
        >
          Excluir
        </button>

      </div>
    `;
  });
}

async function excluirProduto(index){

  await fetch("excluir.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ index })
  });

  carregarProdutos();
}

carregarProdutos();