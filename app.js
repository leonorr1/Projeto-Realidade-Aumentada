document.addEventListener("DOMContentLoaded", () => {
  // Referências de UI
  const statusBadge = document.getElementById("status-badge");
  const controlsPoster1 = document.getElementById("controls-poster-1");
  const controlsPoster2 = document.getElementById("controls-poster-2");
  const infoCard = document.getElementById("info-card");

  const btnAudio = document.getElementById("btn-audio");
  const bgAudio = document.getElementById("bg-audio");

  const btnWater = document.getElementById("btn-water");
  const btnCo2 = document.getElementById("btn-co2");
  const btnToggleAnim1 = document.getElementById("btn-toggle-anim");
  const btnToggleAnim2 = document.getElementById("btn-toggle-anim-2");
  const btnMoreInfo = document.getElementById("btn-more-info");
  const btnCloseCard = document.getElementById("btn-close-card");

  // Referências A-Frame
  const target1 = document.getElementById("target-poster-1");
  const target2 = document.getElementById("target-poster-2");
  const panelWater = document.getElementById("panel-water");
  const panelCo2 = document.getElementById("panel-co2");
  const entityLixo = document.getElementById("entity-lixo");
  const entityCiclo = document.getElementById("entity-ciclo");

  let isAudioPlaying = false;
  let isAnimPaused = false;

  // --- Eventos de deteção dos marcadores ---
  target1.addEventListener("targetFound", () => {
    statusBadge.textContent = "Cartaz 1 detetado: O Problema";
    controlsPoster1.classList.remove("hidden");
    controlsPoster2.classList.add("hidden");
    infoCard.classList.add("hidden");
  });

  target1.addEventListener("targetLost", () => {
    statusBadge.textContent = "Aponta a câmara para um dos cartazes";
    controlsPoster1.classList.add("hidden");
  });

  target2.addEventListener("targetFound", () => {
    statusBadge.textContent = "Cartaz 2 detetado: A Solução";
    controlsPoster2.classList.remove("hidden");
    controlsPoster1.classList.add("hidden");
  });

  target2.addEventListener("targetLost", () => {
    statusBadge.textContent = "Aponta a câmara para um dos cartazes";
    controlsPoster2.classList.add("hidden");
    infoCard.classList.add("hidden");
  });

  // --- Interação 1: Alternar Água vs CO2 (Cartaz 1) ---
  btnWater.addEventListener("click", () => {
    panelWater.setAttribute("visible", true);
    panelCo2.setAttribute("visible", false);
    btnWater.classList.add("active");
    btnCo2.classList.remove("active");
  });

  btnCo2.addEventListener("click", () => {
    panelWater.setAttribute("visible", false);
    panelCo2.setAttribute("visible", true);
    btnCo2.classList.add("active");
    btnWater.classList.remove("active");
  });

  // --- Interação 2: Pausar / Retomar animação 3D ---
  function toggleAnimation() {
    isAnimPaused = !isAnimPaused;
    const state = isAnimPaused ? "pause" : "play";
    entityLixo.setAttribute("animation", "enabled", !isAnimPaused);
    entityCiclo.setAttribute("animation", "enabled", !isAnimPaused);

    const label = isAnimPaused ? "▶️ Retomar" : "⏸️ Pausar";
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
    infoCard.classList.remove("hidden");
  });

  btnCloseCard.addEventListener("click", () => {
    infoCard.classList.add("hidden");
  });
});
