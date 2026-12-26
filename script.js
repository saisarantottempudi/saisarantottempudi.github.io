// All links remain available without JavaScript.
const group = document.querySelector(".filters");
const buttons = [...group.querySelectorAll("button")];
const rows = [...document.querySelectorAll(".projects li")];
const archive = document.querySelector("#archive");
const count = document.querySelector("#count");
const summary = archive.querySelector("summary");

function updateCount() {
  const hits = rows.filter(row => !row.hidden);
  const extra = hits.filter(row => archive.contains(row)).length;
  archive.hidden = extra === 0;
  summary.textContent = archive.open ? (hits.length === extra ? "Hide matching projects" : "Show fewer projects") : `Explore ${extra} more project${extra === 1 ? "" : "s"}`;
  count.textContent = `Showing ${hits.length - (archive.open ? 0 : extra)} of ${hits.length} projects`;
}

group.hidden = false;
archive.addEventListener("toggle", updateCount);
group.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const filter = button.dataset.filter;
  buttons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
  rows.forEach(row => {
    row.hidden = filter !== "all" && row.dataset.cat !== filter;
  });
  archive.open = filter !== "all";
  updateCount();
});
updateCount();
