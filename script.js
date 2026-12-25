// Filters the project list. Without JavaScript every project stays visible.
const group = document.querySelector(".filters");
const buttons = [...group.querySelectorAll("button")];
const rows = [...document.querySelectorAll(".projects li")];
const count = document.querySelector("#count");

group.hidden = false;

group.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const filter = button.dataset.filter;
  buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  rows.forEach((row) => {
    row.hidden = filter !== "all" && row.dataset.cat !== filter;
  });
  count.textContent = `${rows.filter((row) => !row.hidden).length} projects shown`;
});
