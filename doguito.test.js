
const { describe, it, expect, beforeEach, getSummary } = require("./test-runner");
const {
  resetEstado,
  criarCliente, getClientes,
  cadastrarPet, getPets,
  criarProduto, getProdutos,
  adicionarAoCarrinho, removerDoCarrinho, getCarrinho,
  calcularTotal, finalizarCompra,
  criarCarrossel,
} = require("./app.functions");


describe("Testes de Cliente (casos 1–5)", () => {
  beforeEach(() => resetEstado());

  it("1. Deve permitir criar cliente com nome válido", () => {
    const r = criarCliente("Maria", "maria@email.com");
    expect(r.ok).toBe(true);
    expect(getClientes()).toHaveLength(1);
    expect(getClientes()[0].nome).toBe("Maria");
  });

  it("2. Não deve permitir cliente com nome vazio", () => {
    const r = criarCliente("", "maria@email.com");
    expect(r.ok).toBe(false);
    expect(r.erro).toContain("Nome");
    expect(getClientes()).toHaveLength(0);
  });

  it("3. Deve permitir cadastrar cliente com email válido", () => {
    const r = criarCliente("João", "joao@pet.com");
    expect(r.ok).toBe(true);
    expect(getClientes()[0].email).toBe("joao@pet.com");
  });

  it("4. Não deve permitir email inválido (sem @)", () => {
    const r = criarCliente("João", "joaopet.com");
    expect(r.ok).toBe(false);
    expect(r.erro).toContain("Email");
    expect(getClientes()).toHaveLength(0);
  });

  it("5. Deve permitir marcar cliente como VIP", () => {
    criarCliente("Ana", "ana@vip.com", true);
    expect(getClientes()[0].vip).toBe(true);
  });
});

describe("Testes de Pet (casos 6–9)", () => {
  beforeEach(() => resetEstado());

  it("6. Deve permitir cadastrar um pet", () => {
    const r = cadastrarPet("Rex", "Cachorro", 3);
    expect(r.ok).toBe(true);
    expect(getPets()).toHaveLength(1);
  });

  it("7. Pet deve possuir nome obrigatório", () => {
    const r = cadastrarPet("", "Gato", 2);
    expect(r.ok).toBe(false);
    expect(r.erro).toContain("nome");
    expect(getPets()).toHaveLength(0);
  });

  it("8. Pet deve possuir tipo (cachorro, gato, etc.)", () => {
    const r = cadastrarPet("Bolinha", "", 1);
    expect(r.ok).toBe(false);
    expect(r.erro).toContain("tipo");
  });

  it("9. Pet deve possuir idade válida (número)", () => {
    const rTexto    = cadastrarPet("Bolinha", "Gato", "abc");
    const rNegativo = cadastrarPet("Bolinha", "Gato", -1);
    expect(rTexto.ok).toBe(false);
    expect(rNegativo.ok).toBe(false);
  });
});

describe("Testes de Produto (casos 10–13)", () => {
  beforeEach(() => resetEstado());

  it("10. Deve permitir criar produto com nome", () => {
    const r = criarProduto("Ração Premium", 50);
    expect(r.ok).toBe(true);
    expect(getProdutos()[0].nome).toBe("Ração Premium");
  });

  it("11. Produto deve possuir preço maior que zero", () => {
    const r = criarProduto("Ração", 0);
    expect(r.ok).toBe(false);
  });

  it("12. Produto não pode possuir preço negativo", () => {
    const r = criarProduto("Ração", -10);
    expect(r.ok).toBe(false);
    expect(r.erro).toContain("Preço");
  });

  it("13. Produto deve aparecer na lista de produtos cadastrados", () => {
    criarProduto("Coleira", 29.9);
    criarProduto("Shampoo", 19.9);
    expect(getProdutos()).toHaveLength(2);
    expect(getProdutos()[1].nome).toBe("Shampoo");
  });
});

describe("Testes de Carrinho (casos 14–17)", () => {
  beforeEach(() => resetEstado());

  it("14. Deve permitir adicionar produto ao carrinho", () => {
    criarProduto("Ração", 50);
    const r = adicionarAoCarrinho(getProdutos()[0]);
    expect(r.ok).toBe(true);
    expect(getCarrinho()).toHaveLength(1);
  });

  it("15. Deve permitir remover produto do carrinho", () => {
    criarProduto("Ração", 50);
    adicionarAoCarrinho(getProdutos()[0]);
    const r = removerDoCarrinho();
    expect(r.ok).toBe(true);
    expect(getCarrinho()).toHaveLength(0);
  });

  it("16. Carrinho deve listar todos os produtos adicionados", () => {
    criarProduto("Ração", 50);
    criarProduto("Coleira", 30);
    adicionarAoCarrinho(getProdutos()[0]);
    adicionarAoCarrinho(getProdutos()[1]);
    expect(getCarrinho()).toHaveLength(2);
    expect(getCarrinho()[0].nome).toBe("Ração");
    expect(getCarrinho()[1].nome).toBe("Coleira");
  });

  it("17. Carrinho deve calcular o valor total da compra", () => {
    criarProduto("Ração", 50);
    criarProduto("Coleira", 30);
    adicionarAoCarrinho(getProdutos()[0]);
    adicionarAoCarrinho(getProdutos()[1]);
    expect(calcularTotal()).toBe(80); 
  });
});

describe("Testes de Regras de Negócio (casos 18–20)", () => {
  beforeEach(() => resetEstado());

  it("18. Compra acima de R$100 deve aplicar desconto de 10%", () => {
    criarProduto("Super Ração", 120);
    adicionarAoCarrinho(getProdutos()[0]);
    expect(calcularTotal(false)).toBe(108); // 120 * 0.9
  });

  it("19. Cliente VIP deve receber desconto de 15%", () => {
    criarProduto("Super Ração", 120);
    adicionarAoCarrinho(getProdutos()[0]);
    expect(calcularTotal(true)).toBe(91.8);
  });

  it("20. Carrinho não deve aceitar produto com preço igual a zero", () => {
    const r = criarProduto("Brinde", 0);
    expect(r.ok).toBe(false);
    expect(getProdutos()).toHaveLength(0);
  });
});

describe("Outros Testes (casos 21–24)", () => {
  beforeEach(() => resetEstado());

  it("21. Carrinho vazio deve retornar total igual a 0", () => {
    expect(calcularTotal()).toBe(0);
  });

  it("22. Ao finalizar compra o carrinho deve ser limpo", () => {
    criarProduto("Ração", 50);
    adicionarAoCarrinho(getProdutos()[0]);
    finalizarCompra();
    expect(getCarrinho()).toHaveLength(0);
  });

  it("23. Carrossel deve trocar imagens corretamente (lógica de índice)", () => {
    const c = criarCarrossel(3);
    expect(c.getIndex()).toBe(0);
    expect(c.next()).toBe(1);
    expect(c.next()).toBe(2);
    expect(c.next()).toBe(0);   
    expect(c.prev()).toBe(2);   
  });

  it("24. Integração: Adicionar / Remover / Finalizar funcionam corretamente", () => {
    criarProduto("Ração", 60);
    criarProduto("Brinquedo", 50);
    const [p1, p2] = getProdutos();

    adicionarAoCarrinho(p1);
    adicionarAoCarrinho(p2);
    expect(getCarrinho()).toHaveLength(2);

    removerDoCarrinho();                      
    expect(getCarrinho()).toHaveLength(1);
    expect(getCarrinho()[0].nome).toBe("Brinquedo");

    expect(calcularTotal()).toBe(50);        

    const totalFinal = finalizarCompra();
    expect(totalFinal).toBe(50);
    expect(getCarrinho()).toHaveLength(0);    
  });
});

if (failed > 0) process.exit(1);
