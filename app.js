(function () {
  const data = window.SALON_DATA;
  const logos = window.SALON_LOGOS;
  if (!data) return;

  // Populate official SVG monogram on V7 standalone spotlight card
  const v7Mark = document.getElementById("v7-spotlight-logo");
  if (v7Mark && logos && logos[0]) {
    v7Mark.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" role="img" aria-label="${logos[0].name}"><g fill="currentColor">${logos[0].svgInner}</g></svg>`;
  }

  // Copy standalone V7 link button
  const copyBtn = document.getElementById("copy-v7-link");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const v7Url = new URL("./v7-esmeralda-e-ouro/", window.location.href).href;
      const done = () => {
        copyBtn.textContent = "Link da V7 copiado!";
        setTimeout(() => {
          copyBtn.textContent = "Copiar link da V7";
        }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(v7Url).then(done).catch(() => {
          window.prompt("Copie o link separado da Versão 7:", v7Url);
        });
      } else {
        window.prompt("Copie o link separado da Versão 7:", v7Url);
      }
    });
  }

  // Populate 3 mini vector logo tiles in the Logo Studio banner
  const previewRow = document.getElementById("logos-preview-row");
  if (previewRow && logos) {
    [logos[0], logos[1], logos[3]].forEach((logo) => {
      const a = document.createElement("a");
      a.className = "logo-mini-tile";
      a.href = "./logos/index.html";
      a.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" role="img" aria-label="${logo.name}"><g fill="currentColor">${logo.svgInner}</g></svg>
        <span>${logo.name.replace(" (M + Secador)", "")}</span>
      `;
      previewRow.appendChild(a);
    });
  }

  // Populate the 6 alternative versions for in-person presentation
  const grid = document.getElementById("versions-grid");
  data.versions.forEach((v, idx) => {
    const article = document.createElement("article");
    article.className = "version-card";

    const previewHtml = v.previewImage
      ? `<img src="${v.previewImage}" alt="Prévia visual da versão ${v.title}" loading="${idx < 2 ? "eager" : "lazy"}" />`
      : `<div class="poster-preview" aria-label="Prévia tipográfica da versão ${v.title}">
          <div class="poster-preview-top">
            <span>${data.brand.studioName}</span>
            <span>${data.contact.phoneDisplay}</span>
          </div>
          <div class="poster-preview-word">Cabelo leve, sem pressa<span class="poster-preview-dot">.</span></div>
          <div class="poster-preview-tabs">
            <span>Serviços</span>
            <span>Horários</span>
            <span>Local</span>
          </div>
        </div>`;

    const swatchesHtml = v.swatches
      .map((hex) => `<span class="swatch" style="background:${hex}" title="${hex}"></span>`)
      .join("");

    article.innerHTML = `
      <a class="preview-link" href="${v.path}" aria-label="Abrir ${v.title}">
        ${previewHtml}
      </a>
      <div class="card-body">
        <div class="card-top">
          <h3 class="card-title">${idx + 1}. ${v.title}</h3>
          <div class="swatches" aria-label="Paleta: ${v.paletteLabel}">${swatchesHtml}</div>
        </div>
        <p class="card-style">${v.style}</p>
        <p class="card-summary">${v.summary}</p>
        <p class="card-meta"><strong>Testa:</strong> ${v.tests}</p>
        <a class="card-action" href="${v.path}">
          <span>Abrir versão</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </div>
    `;
    grid.appendChild(article);
  });
})();
