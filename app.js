document.addEventListener("DOMContentLoaded", () => {
  const statusBadge = document.getElementById("status-badge");
  const controlsPoster1 = document.getElementById("controls-poster-1");
  const controlsPoster2 = document.getElementById("controls-poster-2");
  const infoCard = document.getElementById("info-card");
  const cardTitle = document.getElementById("card-title");
  const cardText = document.getElementById("card-text");
  const btnCloseCard = document.getElementById("btn-close-card");
  const infoButtons = document.querySelectorAll(".info-btn");

  const target1 = document.getElementById("target-poster-1");
  const target2 = document.getElementById("target-poster-2");

  // Conteúdos de cada botão
  const INFO_DATA = {
    // Cartaz 1 — Lixo Têxtil & Fast Fashion
    agua: {
      title: "Pegada Hídrica (2.700 L)",
      text: "Uma única t-shirt de algodão consome cerca de 2.700 litros de água na produção — o equivalente ao que uma pessoa bebe em 2,5 anos.",
    },
    co2: {
      title: "Emissões de CO₂ (até 8%)",
      text: "A indústria da moda gera até 8% das emissões globais de gases com efeito de estufa, mais do que os voos internacionais e o transporte marítimo juntos.",
    },
    reciclagem: {
      title: "Circularidade (< 1%)",
      text: "Menos de 1% da roupa usada é efetivamente reciclada para produzir novas peças de vestuário. O resto acaba em aterros ou é incinerado.",
    },
    ue: {
      title: "União Europeia (16 kg)",
      text: "Em média, cada cidadão europeu gera cerca de 16 kg de resíduos têxteis por ano. No mundo, descartam-se 92 milhões de toneladas anuais.",
    },

    // Cartaz 2 — Ciclo da Doação em Portugal
    etapa1: {
      title: "1. Entrega e Recolha",
      text: "A roupa, calçado e acessórios são colocados em sacos bem fechados em contentores municipais (Humana, Cáritas) ou em pontos de recolha de lojas e espaços solidários.",
    },
    etapa2: {
      title: "2. Transporte e Triagem",
      text: "Os sacos seguem para centros de triagem (como em Alcochete), onde as peças são separadas manualmente por estado de conservação, tipo de tecido e estação do ano.",
    },
    etapa3: {
      title: "3. Encaminhamento e Destino",
      text: "Conforme a qualidade, as peças seguem para apoio social direto, lojas de segunda mão, exportação ou reciclagem industrial (estopas, enchimentos e novos fios).",
    },
    etapa4: {
      title: "4. Descarte e Valorização",
      text: "Peças molhadas, com bolor ou contaminadas não podem ser recicladas. Tal como o excedente, acabam por seguir para incineração (valorização energética) ou aterro.",
    },
  };

  function clearActiveButtons() {
    infoButtons.forEach((btn) => btn.classList.remove("active"));
  }

  function showCard(key, clickedBtn) {
    const data = INFO_DATA[key];
    if (!data) return;

    clearActiveButtons();
    clickedBtn.classList.add("active");
    cardTitle.textContent = data.title;
    cardText.textContent = data.text;
    infoCard.classList.remove("hidden");
  }

  // Clique nos botões de informação
  infoButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      showCard(btn.dataset.info, btn);
    });
  });

  // Fechar cartão
  btnCloseCard.addEventListener("click", () => {
    infoCard.classList.add("hidden");
    clearActiveButtons();
  });

  // --- Eventos de deteção dos marcadores ---
  target1.addEventListener("targetFound", () => {
    statusBadge.textContent = "Cartaz 1: Impacto da Fast Fashion";
    controlsPoster1.classList.remove("hidden");
    controlsPoster2.classList.add("hidden");
    infoCard.classList.add("hidden");
    clearActiveButtons();
  });

  target1.addEventListener("targetLost", () => {
    statusBadge.textContent = "Aponta a câmara para um dos cartazes";
    controlsPoster1.classList.add("hidden");
    infoCard.classList.add("hidden");
    clearActiveButtons();
  });

  target2.addEventListener("targetFound", () => {
    statusBadge.textContent = "Cartaz 2: Ciclo da Doação";
    controlsPoster2.classList.remove("hidden");
    controlsPoster1.classList.add("hidden");
    infoCard.classList.add("hidden");
    clearActiveButtons();
  });

  target2.addEventListener("targetLost", () => {
    statusBadge.textContent = "Aponta a câmara para um dos cartazes";
    controlsPoster2.classList.add("hidden");
    infoCard.classList.add("hidden");
    clearActiveButtons();
  });
});
