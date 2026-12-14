const btnMenu = document.getElementById("menu-btn");
const navbarList = document.getElementById("navbar-list");
const overlay = document.getElementById("overlay");

// reset Dom
function closeMenu() {
  navbarList.classList.add("translate-x-full");
  navbarList.classList.remove("inline-block", "translate-x-0");
  btnMenu.classList.remove("hidden");
  overlay.classList.add("hidden");
}

btnMenu.addEventListener("click", () => {
  navbarList.classList.remove("translate-x-full");
  navbarList.classList.add("inline-block", "translate-x-0");
  btnMenu.classList.add("hidden");
  overlay.classList.remove("hidden");
});

overlay.addEventListener("click", () => {
  closeMenu();
});
