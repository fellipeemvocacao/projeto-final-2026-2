document.addEventListener("DOMContentLoaded", () => {
  // Menu Responsivo Mobile
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", !expanded);
    });
  }

  // Atualizar Ano no Rodapé
  const spanAno = document.getElementById("ano");
  if (spanAno) {
    spanAno.textContent = new Date().getFullYear();
  }
});