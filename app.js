document.addEventListener("DOMContentLoaded", () => {
  const statusBadge = document.getElementById("status-badge");
  const controlsPoster1 = document.getElementById("controls-poster-1");
  const controlsPoster2 = document.getElementById("controls-poster-2");
  const infoCard = document.getElementById("info-card");
  const cardTitle = document.getElementById("card-title");
  const cardText = document.getElementById("card-text");

  const btnAudio = document.getElementById("btn-audio");
  const bgAudio = document.getElementById("bg-audio");

  const btnWater = document.getElementById("btn-water");
  const btnCo2 = document.getElementById("btn-co2");
  const btnToggleAnim1 = document.getElementById("btn-toggle-anim");
  const btnToggleAnim2 = document.getElementById("btn-toggle-anim-2");
  const btnMoreInfo = document.getElementById("btn-more-info");
  const btnCloseCard = document.getElementById("btn-close-card");

  const target1 = document.getElementById("target-poster-1");
  const target2 = document.getElementById("target-poster-2");
  const entityLixo = document.getElementById("entity-lixo");
  const entityCiclo = document.getElementById("entity-ciclo");

  let isAudioPlaying = false;
  let isAnimPaused = false;

  function showCard(title, text) {
    cardTitle.textContent = title;
    cardText.textContent = text;
    infoCard.classList.remove("hidden");
  }

  // --- Eventos de deteção dos marcadores ---
  target1.addEventListener("targetFound", () => {
    statusBadge.textContent = "Cartaz 1: Impacto da Fast Fashion";
    controlsPoster1.classList.remove("hidden");
    controlsPoster2.classList.add("hidden");
    infoCard.classList.add("hidden");
  });

  target1.addEventListener("targetLost", () => {
    statusBadge.textContent = "Aponta a câmara para um dos cartazes";
    controlsPoster1.classList.add("hidden");
    infoCard.classList.add("hidden");
  });

  target2.addEventListener("targetFound", () => {
    statusBadge.textContent = "Cartaz 2: Ciclo da Doação";
    controlsPoster2.classList.remove("hidden");
    controlsPoster1.classList.add("hidden");
    infoCard.classList.add("hidden");
  });

  target2.addEventListener("targetLost", () => {
    statusBadge.textContent = "Aponta a câmara para um dos cartazes";
    controlsPoster2.classList.add("hidden");
    infoCard.classList.add("hidden");
  });

  // --- Interação 1: Mostrar detalhes Água vs CO₂ (Cartaz 1) ---
  btnWater.addEventListener("click", () => {
    btnWater.classList.add("active");
    btnCo2.classList.remove("active");
    showCard(
      "Pegada Hídrica",
      "Uma única t-shirt de algodão consome cerca de 2.700 litros de água — o equivalente ao que uma pessoa bebe em 2,5 anos.",
    );
  });

  btnCo2.addEventListener("click", () => {
    btnCo2.classList.add("active");
    btnWater.classList.remove("active");
    showCard(
      "Emissões de CO₂",
      "A indústria da moda representa até 8% das emissões globais de gases com efeito de estufa, superando a aviação internacional.",
    );
  });

  // --- Interação 2: Pausar / Retomar animação 3D ---
  function toggleAnimation() {
    isAnimPaused = !isAnimPaused;
    entityLixo.setAttribute("animation", "enabled", !isAnimPaused);
    entityCiclo.setAttribute("animation", "enabled", !isAnimPaused);

    const label = isAnimPaused ? "Retomar" : "Pausar";
    btnToggleAnim1.textContent = label;
    btnToggleAnim2.textContent = label;
  }

  btnToggleAnim1.addEventListener("click", toggleAnimation);
  btnToggleAnim2.addEventListener("click", toggleAnimation);

  // --- Interação 3: Ligar / Desligar Áudio ---
  btnAudio.addEventListener("click", async () => {
    if (isAudioPlaying) {
      bgAudio.pause();
      btnAudio.textContent = "🔇";
      isAudioPlaying = false;
    } else {
      try {
        await bgAudio.play();
        btnAudio.textContent = "🔊";
        isAudioPlaying = true;
      } catch (err) {
        console.warn("Não foi possível reproduzir o áudio:", err);
      }
    }
  });

  // --- Ação Cartaz 2: Abrir/Fechar cartão informativo ---
  btnMoreInfo.addEventListener("click", () => {
    showCard(
      "EcoWear",
      "Troca, doa ou empresta roupa com outros estudantes e ajuda a manter as peças em circulação por mais tempo.",
    );
  });

  btnCloseCard.addEventListener("click", () => {
    infoCard.classList.add("hidden");
  });
});
