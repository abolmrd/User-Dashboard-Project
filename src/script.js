const btnMenu = document.getElementById("menu-btn");
const navbarList = document.getElementById("navbar-list");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("close-menu");
const bodyTag = document.body;

// reset Dom
function closeMenu() {
  navbarList.classList.add("translate-x-full");
  navbarList.classList.remove("translate-x-0", "open");
  btnMenu.classList.remove("hidden");
  overlay.classList.add("hidden");
  bodyTag.classList.remove("overflow-hidden");
}

function openMenu() {
  navbarList.classList.remove("translate-x-full");
  navbarList.classList.add("translate-x-0", "open");
  btnMenu.classList.add("hidden");
  overlay.classList.remove("hidden");
  bodyTag.classList.add("overflow-hidden");
}

// Add EventListener

btnMenu.addEventListener("click", () => {
  openMenu();
});

overlay.addEventListener("click", () => {
  closeMenu();
});

closeBtn.addEventListener("click", () => {
  closeMenu();
});

window.addEventListener("resize", () => {
  overlay.classList.add("hidden");
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navbarList.classList.contains("open")) {
    closeMenu();
  }
});
