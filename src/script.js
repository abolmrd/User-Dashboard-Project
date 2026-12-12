const btnMenu = document.getElementById("menu-btn");
const navbarList = document.getElementById("navbar-list");
const overlay = document.getElementById("overlay");

// reset Dom
function resetDom() {
  navbarList.classList.add("translate-x-full");
  navbarList.classList.remove("inline-block", "w-2/5", "translate-x-0");
  btnMenu.classList.remove("hidden");
  overlay.classList.add("hidden");
}

btnMenu.addEventListener("click", () => {
  navbarList.classList.remove("hidden", "translate-x-full");
  navbarList.classList.add("inline-block", "w-2/5", "translate-x-0");
  btnMenu.classList.add("hidden");
  overlay.classList.remove("hidden");
  console.log(navbarList.className);
});

window.addEventListener("load", () => {
  resetDom();
});
overlay.addEventListener("click", () => {
  resetDom();
});
