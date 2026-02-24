document.addEventListener("DOMContentLoaded", () => {
  const toggleButton = document.getElementById("toggle-spin");
  const models = document.querySelectorAll(
    "a-entity[mindar-image-target] a-gltf-model",
  );

  if (!toggleButton || models.length === 0) {
    return;
  }

  let isSpinning = false;

  const spinAnimation =
    "property: rotation; to: 0 360 0; loop: true; dur: 3000; easing: linear";

  toggleButton.addEventListener("click", () => {
    isSpinning = !isSpinning;

    models.forEach((model) => {
      if (isSpinning) {
        model.setAttribute("animation__spin", spinAnimation);
      } else {
        model.removeAttribute("animation__spin");
      }
    });

    toggleButton.textContent = isSpinning ? "Stop draaien" : "Start draaien";
  });
});
