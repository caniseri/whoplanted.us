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
