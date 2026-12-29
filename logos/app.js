(function () {
  const logos = window.SALON_LOGOS;
  const data = window.SALON_DATA;
  if (!logos || !data) return;

  const SURFACE_COLORS = {
    emerald: { bg: "#05190F", fg: "#E3BE75" },
    cream: { bg: "#F6F1E9", fg: "#241811" },
    noir: { bg: "#111111", fg: "#E6CA8E" },
    mono: { bg: "#FFFFFF", fg: "#111111" },
  };

  let currentSurface = "emerald";
  let selectedLogoId = logos[0].id;

  function makeSvgMarkup(logo, color, sizeAttr) {
    const dims = sizeAttr ? ` width="${sizeAttr}" height="${sizeAttr}"` : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"${dims} role="img" aria-label="${logo.name}"><g fill="${color}">${logo.svgInner}</g></svg>`;
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadSvg(logo) {
    const palette = SURFACE_COLORS[currentSurface];
    const svg = makeSvgMarkup(logo, palette.fg, 512);
    downloadBlob(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }), `${logo.downloadName}-${currentSurface}.svg`);
  }

  function downloadPng(logo) {
    const palette = SURFACE_COLORS[currentSurface];
    const svg = makeSvgMarkup(logo, palette.fg, 1024);
    const svgBlob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 1024;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = palette.bg;
      ctx.fillRect(0, 0, 1024, 1024);
      ctx.drawImage(img, 96, 96, 832, 832);
      URL.revokeObjectURL(url);
      canvas.toBlob((pngBlob) => {
        if (pngBlob) {
          downloadBlob(pngBlob, `${logo.downloadName}-${currentSurface}-1024px.png`);
        }
      }, "image/png");
    };
    img.src = url;
  }

  // Render 6 logo cards
  const grid = document.getElementById("logos-grid");
  const selector = document.getElementById("mockup-selector");

  logos.forEach((logo, index) => {
    const opt = document.createElement("option");
    opt.value = logo.id;
    opt.textContent = `${index + 1}. ${logo.name}`;
    selector.appendChild(opt);

    const card = document.createElement("article");
    card.className = "logo-card";
    card.innerHTML = `
      <div class="logo-stage">
        <div class="logo-mark-lg">${makeSvgMarkup(logo, "currentColor")}</div>
        <div class="logo-lockup">
          <span class="lockup-name">MÁRCIA BASTOS</span>
          <span class="lockup-sub">cabeleireira</span>
        </div>
      </div>
      <div class="scale-strip">
        <span>Teste de escala</span>
        <div class="scale-samples" aria-label="Prévia em 48, 24 e 16 pixels">
          <span>${makeSvgMarkup(logo, "currentColor", 40)}</span>
          <span>${makeSvgMarkup(logo, "currentColor", 24)}</span>
          <span>${makeSvgMarkup(logo, "currentColor", 16)}</span>
        </div>
      </div>
      <div class="logo-info">
        <div class="logo-heading">
          <h3>${index + 1}. ${logo.name}</h3>
          <span class="logo-cat">${logo.category}</span>
        </div>
        ${logo.usedInV7 ? '<p class="logo-v7-note">Aplicada como logo oficial na versão 7 (Esmeralda e Ouro).</p>' : ""}
        <p>${logo.idea}</p>
        <p class="logo-best"><strong>Onde brilha:</strong> ${logo.bestFor}</p>
        <div class="logo-actions">
          <button type="button" class="btn-primary" data-action="mockup" data-id="${logo.id}">Ver nas aplicações</button>
          <button type="button" class="action-link" data-action="svg" data-id="${logo.id}">Baixar SVG</button>
          <button type="button" class="action-link" data-action="png" data-id="${logo.id}">Baixar PNG</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  function renderMockups(logoId) {
    const logo = logos.find((l) => l.id === logoId) || logos[0];
    selectedLogoId = logo.id;
    selector.value = logo.id;

    const markup = makeSvgMarkup(logo, "currentColor");
    document.getElementById("mock-avatar").innerHTML = markup;
    document.getElementById("mock-card-logo").innerHTML = markup;
    document.getElementById("mock-sign-logo").innerHTML = markup;
    document.getElementById("mock-fabric-logo").innerHTML = markup;
  }

  // Wire brand info in mockups
  document.getElementById("mock-social-name").textContent = data.brand.studioName;
  document.getElementById("mock-card-phone").textContent = data.contact.phoneDisplay;
  document.getElementById("mock-card-address").textContent = `${data.brand.streetAddress} · ${data.brand.cityState}`;

  // Surface switcher
  const surfaceBtns = Array.from(document.querySelectorAll("#surface-switcher button"));
  surfaceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentSurface = btn.dataset.surface;
      document.body.dataset.surface = currentSurface;
      surfaceBtns.forEach((b) => b.setAttribute("aria-checked", String(b === btn)));
    });
  });

  // Card action clicks
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const logo = logos.find((l) => l.id === btn.dataset.id);
    if (!logo) return;

    if (btn.dataset.action === "svg") {
      downloadSvg(logo);
    } else if (btn.dataset.action === "png") {
      downloadPng(logo);
    } else if (btn.dataset.action === "mockup") {
      renderMockups(logo.id);
      document.getElementById("aplicacoes").scrollIntoView({ behavior: "smooth" });
    }
  });

  selector.addEventListener("change", () => renderMockups(selector.value));
  renderMockups(selectedLogoId);
})();
