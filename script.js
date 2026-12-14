document.addEventListener("DOMContentLoaded", () => {
  const statusText = document.getElementById("status-text");
  const arTarget = document.getElementById("ar-target");

  if (!arTarget || !statusText) return;

  const defaultMessage = statusText.textContent;

  arTarget.addEventListener("targetFound", () => {
    console.log("Poster detetado!");
    statusText.textContent = "Poster detetado!";
    statusText.style.background = "rgba(22, 163, 74, 0.85)";
  });

  arTarget.addEventListener("targetLost", () => {
    console.log("Poster perdido.");
    statusText.textContent = defaultMessage;
    statusText.style.background = "rgba(0, 0, 0, 0.75)";
  });
});
