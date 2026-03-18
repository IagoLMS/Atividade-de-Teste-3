
let clientes = [];
let pets = [];
let produtos = [];
let carrinho = [];

function resetEstado() {
  clientes = [];
  pets = [];
  produtos = [];
  carrinho = [];
}

function criarCliente(nome, email, vip = false) {
  if (!nome || nome.trim() === "") {
    return { ok: false, erro: "Nome inválido" };
  }
  if (!email.includes("@")) {
    return { ok: false, erro: "Email inválido" };
  }
  clientes.push({ nome: nome.trim(), email, vip });
  return { ok: true };
}

function getClientes() {
  return clientes;
}

function cadastrarPet(nome, tipo, idade) {
  if (!nome || nome.trim() === "") {
    return { ok: false, erro: "Pet precisa de nome" };
  }
  if (!tipo || tipo.trim() === "") {
    return { ok: false, erro: "Pet precisa de tipo" };
  }
  const idadeNum = parseInt(idade);
  if (isNaN(idadeNum) || idadeNum < 0) {
    return { ok: false, erro: "Idade inválida" };
  }
  pets.push({ nome: nome.trim(), tipo: tipo.trim(), idade: idadeNum });
  return { ok: true };
}

function getPets() {
  return pets;
}

function criarProduto(nome, preco) {
  const precoNum = parseFloat(preco);
  if (!nome || nome.trim() === "") {
    return { ok: false, erro: "Nome do produto inválido" };
  }
  if (isNaN(precoNum) || precoNum < 0) {
    return { ok: false, erro: "Preço inválido" };
  }
  if (precoNum === 0) {
    return { ok: false, erro: "Preço não pode ser zero" };
  }
  produtos.push({ nome: nome.trim(), preco: precoNum });
  return { ok: true };
}

function getProdutos() {
  return produtos;
}

function adicionarAoCarrinho(produto) {
  if (!produto) return { ok: false, erro: "Produto inválido" };
  carrinho.push(produto);
  return { ok: true };
}

function removerDoCarrinho() {
  if (carrinho.length === 0) return { ok: false, erro: "Carrinho vazio" };
  carrinho.shift();
  return { ok: true };
}

function getCarrinho() {
  return carrinho;
}

function calcularTotal(clienteVip = false) {
  let total = carrinho.reduce((acc, p) => acc + p.preco, 0);

  if (total > 100) {
    total *= 0.9; 
  }
  if (clienteVip) {
    total *= 0.85; 
  }

  return parseFloat(total.toFixed(2));
}


function finalizarCompra(clienteVip = false) {
  const total = calcularTotal(clienteVip);
  carrinho = [];
  return total;
}

function criarCarrossel(totalSlides) {
  let index = 0;

  function next() {
    index++;
    if (index >= totalSlides) index = 0;
    return index;
  }

  function prev() {
    index--;
    if (index < 0) index = totalSlides - 1;
    return index;
  }

  function getIndex() {
    return index;
  }

  return { next, prev, getIndex };
}

module.exports = {
  resetEstado,
  criarCliente, getClientes,
  cadastrarPet, getPets,
  criarProduto, getProdutos,
  adicionarAoCarrinho, removerDoCarrinho, getCarrinho,
  calcularTotal,
  finalizarCompra,
  criarCarrossel,
};
