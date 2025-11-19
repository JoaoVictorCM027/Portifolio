const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
hamburger.addEventListener("click", () => {
  // função para adicionar a classe active ao clicar no hamburguer
  navLinks.classList.toggle("active");
  if (navLinks.classList.contains("active")) {
    // verifica se a classe active está  ativa
    hamburger.innerHTML =
      '<span class="material-symbols-outlined">close</span>';
  } else {
    hamburger.innerHTML = '<span class="material-symbols-outlined">☰</span>';
  }
});
