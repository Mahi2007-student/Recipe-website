// Toggle steps visibility for each recipe card
document.querySelectorAll(".recipe-card").forEach((card) => {
  const btn = card.querySelector(".toggle-btn");
  const steps = card.querySelector(".steps");

  btn.addEventListener("click", () => {
    steps.classList.toggle("show");
    btn.textContent = steps.classList.contains("show")
      ? "Hide Steps"
      : "View Steps";
  });
});
