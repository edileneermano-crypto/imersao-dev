let cardContainer = document.querySelector("main"); // Seleciona o elemento <main> para inserir os cards
let campoBusca = document.querySelector("header input");
let botaoBusca = document.querySelector("#botao-busca");
let dados = [];

async function iniciarBusca() {
  // Se os dados ainda não foram carregados, busca do JSON.
  if (dados.length === 0) {
    try {
      let resposta = await fetch("data.json");
      dados = await resposta.json();
    } catch (error) {
      console.error("Falha ao buscar dados:", error);
      return; // Interrompe a execução se houver erro
    }
  }

  const termoBusca = campoBusca.value.toLowerCase();
  const dadosFiltrados = dados.filter(
    (dado) =>
      dado.nome.toLowerCase().includes(termoBusca) ||
      dado.descricao.toLowerCase().includes(termoBusca)
  );

  renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
  cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
  for (let dado of dados) {
    let article = document.createElement("article");
    article.classList.add("card");
    article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.data_criacao}</p>
        <p><strong>Tags:</strong> ${dado.tags.join(", ")}</p>
        <p>${dado.descricao}</p> 
        <a href="${dado.link_oficial}" target="_blank">Saiba mais</a>
        `;
    cardContainer.appendChild(article);
  }
}

// Adiciona os "escutadores" de eventos para acionar a busca
campoBusca.addEventListener("input", iniciarBusca);
botaoBusca.addEventListener("click", iniciarBusca);

// Inicia a busca (e renderiza todos os cards) assim que a página carrega
iniciarBusca();
