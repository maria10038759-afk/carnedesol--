document.addEventListener("DOMContentLoaded", () => {
  // 1. Menu responsivo para celular
  const menuBtn = document.getElementById("menuBtn");
  const menuNav = document.getElementById("menuNav");

  if (menuBtn && menuNav) {
    menuBtn.addEventListener("click", () => {
      const aberto = menuNav.classList.toggle("aberto");
      menuBtn.setAttribute("aria-expanded", String(aberto));
    });
  }

  // 2. Filtro de estabelecimentos na página "Onde encontrar"
  const botoesFiltro = document.querySelectorAll(".filtro-btn");
  const cardsLocais = document.querySelectorAll(".local-card");

  if (botoesFiltro.length > 0 && cardsLocais.length > 0) {
    botoesFiltro.forEach((botao) => {
      botao.addEventListener("click", () => {
        botoesFiltro.forEach((btn) => btn.classList.remove("ativo"));
        botao.classList.add("ativo");

        const categoria = botao.getAttribute("data-filtro");
        cardsLocais.forEach((card) => {
          const cardCategoria = card.getAttribute("data-categoria");
          card.style.display = (categoria === "todos" || categoria === cardCategoria) ? "block" : "none";
        });
      });
    });
  }

  // 3. Calculadora de compra na página "Onde encontrar" (300g por pessoa)
  const calcularBtn = document.getElementById("calcularCarneBtn");
  const qtdInput = document.getElementById("qtdPessoas");
  const resultadoEl = document.getElementById("resultadoCarne");

  if (calcularBtn && qtdInput && resultadoEl) {
    calcularBtn.addEventListener("click", () => {
      const pessoas = Math.max(1, parseInt(qtdInput.value, 10) || 1);
      const quilos = (pessoas * 0.3).toFixed(1).replace(".", ",");
      resultadoEl.innerHTML = `Para <strong>${pessoas} pessoa(s)</strong>, recomendamos encomendar cerca de <strong>${quilos} kg</strong> de carne de sol.`;
    });
  }

  // 4. Copiar referências bibliográficas na página "Fontes"
  const copiarBtn = document.getElementById("copiarFontesBtn");
  const listaReferencias = document.getElementById("listaReferencias");
  const avisoCopia = document.getElementById("avisoCopia");

  if (copiarBtn && listaReferencias) {
    copiarBtn.addEventListener("click", async () => {
      const texto = Array.from(listaReferencias.querySelectorAll("li"))
        .map((item) => "• " + item.innerText.trim())
        .join("\n");

      try {
        await navigator.clipboard.writeText(texto);
        avisoCopia.textContent = "Referências copiadas!";
        setTimeout(() => { avisoCopia.textContent = ""; }, 3000);
      } catch (erro) {
        avisoCopia.textContent = "Selecione e copie o texto acima manualmente.";
      }
    });
  }

  // 5. Revelar logo discreta da escola ao clicar no rodapé
  const logosEscola = document.querySelectorAll(".escola-secreta");
  logosEscola.forEach((logo) => {
    logo.addEventListener("click", () => {
      logo.classList.toggle("revelada");
    });
  });
});