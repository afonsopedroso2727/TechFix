// Menu no telemóvel
const botaoMenu = document.getElementById("botao-menu");
const menu = document.getElementById("menu");

botaoMenu.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", aberto);
});

// Produtos de exemplo (mais tarde vêm da base de dados, via PHP)
const produtos = [
  { nome: "Telemóvel recondicionado", preco: 149.9 },
  { nome: "Portátil usado", preco: 289 },
  { nome: "Carregador USB-C", preco: 12.5 }
];

const lista = document.getElementById("lista-produtos");

produtos.forEach((produto) => {
  const cartao = document.createElement("article");

  const titulo = document.createElement("h3");
  titulo.textContent = produto.nome;

  const preco = document.createElement("p");
  preco.textContent = produto.preco.toLocaleString("pt-PT", {
    style: "currency",
    currency: "EUR"
  });

  cartao.append(titulo, preco);
  lista.appendChild(cartao);
});

// Formulário: por agora não envia nada, falta ligar ao PHP
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  document.getElementById("resposta").textContent =
    "Formulário preenchido. O envio ainda não está ligado.";
});
