document.addEventListener("DOMContentLoaded", () => {
  const toggleButton = document.getElementById("toggle-headmic");
  const headmicModel = document.getElementById("headmic-model");

  if (!toggleButton || !headmicModel) {
    return;
  }

  let isVisible = false;

  toggleButton.addEventListener("click", () => {
    isVisible = !isVisible;
    headmicModel.setAttribute("visible", isVisible);
    toggleButton.textContent = isVisible ? "Verberg headmic" : "Toon headmic";
  });
});
