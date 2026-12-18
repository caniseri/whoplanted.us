const menu = document.getElementById("menu");
const nav = document.getElementById("navigation");
const mobile = matchMedia("(max-width:48rem)");

function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
}
function matchScreen() {
  menu.hidden = !mobile.matches;
  closeMenu();
}
matchScreen();
mobile.addEventListener("change", matchScreen);
menu.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", menu.getAttribute("aria-expanded") !== "true");
});
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) closeMenu();
});
document.addEventListener("focusin", event => {
  if (!nav.contains(event.target) && event.target !== menu) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});

const reader = document.getElementById("reader");
const preview = document.getElementById("preview");
const sample = document.getElementById("sample");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const page = document.getElementById("page");
const leaves = [
  [4, "A world takes root. An imagined seed at the edge of a host atmosphere."],
  [13, "Of sections and shadows. A diagram of a sphere passing through a plane."],
  [18, "A tree for one recipient. Nia’s crayon drawing for Mama’s listening robot."],
  [24, "A bird behind the shoulder. A city inside the outline of a blue bird."]
];
let current;
function showPage(index) {
  if (!leaves[index]) return;
  current = index;
  const [number, description] = leaves[index];
  sample.src = "assets/page-" + number + ".webp";
  sample.alt = description;
  page.textContent = "Page " + number;
  prev.disabled = index === 0;
  next.disabled = index === leaves.length - 1;
}
if (typeof reader.showModal === "function") {
  preview.hidden = false;
  preview.addEventListener("click", () => {
    showPage(0);
    reader.showModal();
  });
  prev.addEventListener("click", () => showPage(current - 1));
  next.addEventListener("click", () => showPage(current + 1));
  reader.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") showPage(current - 1);
    if (e.key === "ArrowRight") showPage(current + 1);
  });
  reader.addEventListener("click", e => {
    if (e.target === reader) reader.close();
  });
}
