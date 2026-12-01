
/* ========================================
   LEVES PASSOS BY DAYA
   Catálogo especial de Natal
======================================== */

/* WHATSAPP DA LOJA */

const WHATSAPP = "553171673060";

/* ========================================
   CATÁLOGO DE PRODUTOS
======================================== */

const produtos = [
  ...Array.from({ length: 17 }, (_, i) => ({
    id: i + 1,
    nome: `Tênis ${String(i + 1).padStart(2, "0")}`,
    categoria: "Tênis",
    preco: null,
    imagem: `produtos/produto-${String(i + 1).padStart(3, "0")}.jpg`,
    tag: "COLEÇÃO"
  })),

  ...Array.from({ length: 28 }, (_, i) => {
    const numero = i + 18;

    return {
      id: numero,
      nome: `Sandália ${String(i + 1).padStart(2, "0")}`,
      categoria: "Sandálias",
      preco: null,
      imagem: `produtos/produto-${String(numero).padStart(3, "0")}.jpg`,
      tag: "COLEÇÃO"
    };
  })
];

/* ========================================
   VARIÁVEIS
======================================== */

let categoriaAtual = "Todos";
let buscaAtual = "";
let sacola = [];

const grade = document.getElementById("gradeProdutos");

/* ========================================
   FORMATAÇÃO DE PREÇOS
======================================== */

function moeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

/* ========================================
   FILTRAGEM DE PRODUTOS
======================================== */

function obterProdutosVisiveis() {
  let lista = produtos.filter(produto => {

    const correspondeCategoria =
      categoriaAtual === "Todos" ||
      produto.categoria === categoriaAtual;

    const correspondeBusca =
      (produto.nome + " " + produto.categoria)
        .toLocaleLowerCase("pt-BR")
        .includes(buscaAtual);

    return correspondeCategoria && correspondeBusca;
  });

  const ordenacao = document.getElementById("ordenacao").value;

  if (ordenacao === "nome") {
    lista.sort((a, b) =>
      a.nome.localeCompare(b.nome, "pt-BR")
    );
  }

  return lista;
}

/* ========================================
   EXIBIÇÃO DOS PRODUTOS
======================================== */

function renderizarProdutos() {
  const lista = obterProdutosVisiveis();

  grade.innerHTML = lista.map(produto => `
    <article class="produto-card">

      <div class="produto-foto">

        <img
          src="${produto.imagem}"
          alt="${produto.nome}"
          loading="lazy"
          onerror="this.style.display='none'"
        >

        <span class="etiqueta-produto">
          ${produto.tag}
        </span>

        <button
          class="adicionar"
          data-adicionar="${produto.id}"
          aria-label="Adicionar ${produto.nome} à sacola"
        >
          +
        </button>

      </div>

      <div class="produto-info">

        <span class="produto-categoria">
          ${produto.categoria}
        </span>

        <h3>${produto.nome}</h3>

        <p>
          Consulte cores, numeração e disponibilidade.
        </p>

        <strong class="preco">
          ${
            produto.preco === null
              ? "Consulte o valor"
              : moeda(produto.preco)
          }
        </strong>

      </div>

    </article>
  `).join("");

  document.getElementById("semResultados").hidden =
    lista.length !== 0;
}

/* ========================================
   CONTADOR DA SACOLA
======================================== */

function atualizarContador() {
  const quantidade = sacola.reduce(
    (total, item) => total + item.quantidade,
    0
  );

  document.getElementById("contadorCarrinho").textContent =
    quantidade;
}

/* ========================================
   ABRIR E FECHAR SACOLA
======================================== */

function abrirSacola() {
  document.getElementById("fundoModal").hidden = false;
  renderizarSacola();
}

function fecharSacola() {
  document.getElementById("fundoModal").hidden = true;
}

/* ========================================
   ADICIONAR PRODUTO
======================================== */

function adicionarProduto(id) {
  const item = sacola.find(produto => produto.id === id);

  if (item) {
    item.quantidade++;
  } else {
    sacola.push({
      id: id,
      quantidade: 1
    });
  }

  atualizarContador();
  renderizarSacola();
  abrirSacola();
}

/* ========================================
   EXIBIR ITENS DA SACOLA
======================================== */

function renderizarSacola() {
  const container = document.getElementById("itensCarrinho");

  if (sacola.length === 0) {
    container.innerHTML = `
      <p>Sua sacola está vazia.</p>
      <p>Que tal escolher um novo favorito?</p>
    `;
  } else {
    container.innerHTML = sacola.map(item => {
      const produto = produtos.find(
        p => p.id === item.id
      );

      return `
        <article class="item-sacola">

          <img
            src="${produto.imagem}"
            alt="${produto.nome}"
          >

          <div>

            <h3>${produto.nome}</h3>

            <p>Preço a confirmar</p>

            <div class="controles-qtd">

              <button
                data-qtd="${produto.id}"
                data-delta="-1"
                aria-label="Diminuir quantidade"
              >
                −
              </button>

              <span>${item.quantidade}</span>

              <button
                data-qtd="${produto.id}"
                data-delta="1"
                aria-label="Aumentar quantidade"
              >
                +
              </button>

            </div>

            <button
              class="remover-item"
              data-remover="${produto.id}"
            >
              Remover
            </button>

          </div>

        </article>
      `;
    }).join("");
  }

  document.getElementById("totalCarrinho").textContent =
    "A confirmar";

  document.getElementById("finalizarPedido").disabled =
    sacola.length === 0;
}

/* ========================================
   WHATSAPP
======================================== */

function enviarWhatsApp(mensagem) {
  const endereco =
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

  window.open(endereco, "_blank", "noopener");
}

/* ========================================
   FINALIZAR PEDIDO
======================================== */

function finalizarPedido() {
  if (sacola.length === 0) return;

  const linhas = sacola.map(item => {
    const produto = produtos.find(
      p => p.id === item.id
    );

    return `
- ${produto.nome}
  Categoria: ${produto.categoria}
  Quantidade: ${item.quantidade}
  Preço: a confirmar
    `;
  });

  const mensagem = [
    "Olá! Vim pelo site da Leves Passos by Daya. ❤️",
    "",
    "Gostaria de consultar os seguintes produtos:",
    ...linhas,
    "",
    "Pode confirmar os preços, numerações, disponibilidade, frete e formas de pagamento?",
    "",
    "Aguardo o atendimento!"
  ].join("\n");

  enviarWhatsApp(mensagem);
}

/* ========================================
   PESQUISA
======================================== */

document.getElementById("formBusca")
  .addEventListener("submit", evento => {

    evento.preventDefault();

    buscaAtual = document.getElementById("campoBusca")
      .value
      .trim()
      .toLocaleLowerCase("pt-BR");

    renderizarProdutos();
  });

document.getElementById("campoBusca")
  .addEventListener("input", evento => {

    buscaAtual = evento.target.value
      .trim()
      .toLocaleLowerCase("pt-BR");

    renderizarProdutos();
  });

/* ========================================
   ORDENAÇÃO
======================================== */

document.getElementById("ordenacao")
  .addEventListener("change", renderizarProdutos);

/* ========================================
   FILTROS E MENU
======================================== */

function selecionarCategoria(categoria) {
  categoriaAtual = categoria;

  document.querySelectorAll("[data-filtro]").forEach(elemento => {
    elemento.classList.toggle(
      "ativo",
      elemento.dataset.filtro === categoria
    );

    elemento.classList.toggle(
      "selecionado",
      elemento.dataset.filtro === categoria
    );
  });

  renderizarProdutos();
}

document.addEventListener("click", evento => {
  const filtro = evento.target.closest("[data-filtro]");

  if (!filtro) return;

  selecionarCategoria(filtro.dataset.filtro);
});

/* ========================================
   CLIQUES NOS PRODUTOS
======================================== */

grade.addEventListener("click", evento => {
  const botao = evento.target.closest("[data-adicionar]");

  if (!botao) return;

  adicionarProduto(Number(botao.dataset.adicionar));
});

/* ========================================
   CONTROLES DA SACOLA
======================================== */

document.getElementById("abrirCarrinho")
  .addEventListener("click", abrirSacola);

document.getElementById("fecharCarrinho")
  .addEventListener("click", fecharSacola);

document.getElementById("fundoModal")
  .addEventListener("click", evento => {

    if (evento.target.id === "fundoModal") {
      fecharSacola();
    }
  });

document.addEventListener("keydown", evento => {
  if (evento.key === "Escape") {
    fecharSacola();
  }
});

/* ========================================
   ALTERAR QUANTIDADES E REMOVER
======================================== */

document.getElementById("itensCarrinho")
  .addEventListener("click", evento => {

    const botaoQuantidade =
      evento.target.closest("[data-qtd]");

    const botaoRemover =
      evento.target.closest("[data-remover]");

    if (botaoQuantidade) {
      const id = Number(botaoQuantidade.dataset.qtd);
      const delta = Number(botaoQuantidade.dataset.delta);

      const item = sacola.find(
        produto => produto.id === id
      );

      if (item) {
        item.quantidade += delta;
      }

      sacola = sacola.filter(
        item => item.quantidade > 0
      );

      atualizarContador();
      renderizarSacola();
    }

    if (botaoRemover) {
      const id = Number(botaoRemover.dataset.remover);

      sacola = sacola.filter(
        item => item.id !== id
      );

      atualizarContador();
      renderizarSacola();
    }
  });

/* ========================================
   ESVAZIAR SACOLA
======================================== */

document.getElementById("limparCarrinho")
  .addEventListener("click", () => {

    sacola = [];

    atualizarContador();
    renderizarSacola();
  });

/* ========================================
   FINALIZAÇÃO
======================================== */

document.getElementById("finalizarPedido")
  .addEventListener("click", finalizarPedido);

/* ========================================
   CONTATO DA LOJA
======================================== */

document.getElementById("falarLoja")
  .addEventListener("click", () => {

    enviarWhatsApp(
      "Olá! Vim pelo site da Leves Passos by Daya e gostaria de conhecer os produtos. ❤️"
    );
  });

/* ========================================
   INICIALIZAÇÃO
======================================== */

renderizarProdutos();
atualizarContador();
