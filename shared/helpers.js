/**
 * Utilitários compartilhados por todas as 6 versões:
 * - Links de WhatsApp, Google Maps e Waze
 * - Cálculo automático de horário ("Aberto agora")
 * - Barra discreta de navegação da vitrine (quando isDemo === true)
 * - Modo "Campos editáveis" para ajudar a visualizar o que trocar
 */
window.SalonHelpers = (function () {
  function whatsappUrl(message) {
    const d = window.SALON_DATA;
    const text = message || d.contact.defaultMessage;
    return `https://wa.me/${d.contact.whatsappDigits}?text=${encodeURIComponent(text)}`;
  }

  function whatsappServicesUrl(selectedNames) {
    const d = window.SALON_DATA;
    if (!selectedNames || selectedNames.length === 0) {
      return whatsappUrl(d.contact.defaultMessage);
    }
    const list =
      selectedNames.length === 1
        ? selectedNames[0]
        : `${selectedNames.slice(0, -1).join(", ")} e ${selectedNames[selectedNames.length - 1]}`;
    return whatsappUrl(
      `Oi, ${d.brand.ownerFirstName}! Vi seu site e gostaria de agendar: ${list}. Quais horários você tem disponíveis?`
    );
  }

  function googleMapsUrl(includeStreet) {
    const b = window.SALON_DATA.brand;
    const query = includeStreet ? `${b.streetAddress}, ${b.neighborhood}, ${b.cityState}` : `${b.neighborhood}, ${b.cityState}`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  function wazeUrl(includeStreet) {
    const b = window.SALON_DATA.brand;
    const query = includeStreet ? `${b.streetAddress}, ${b.neighborhood}, ${b.cityState}` : `${b.neighborhood}, ${b.cityState}`;
    return `https://waze.com/ul?q=${encodeURIComponent(query)}`;
  }

  function parseMinutes(hhmm) {
    if (!hhmm) return null;
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  }

  function getOpenStatus(nowDate) {
    const hours = window.SALON_DATA.hours;
    const now = nowDate || new Date();
    const todayIdx = now.getDay();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const today = hours.find((h) => h.dayIndex === todayIdx);

    if (today && today.open && today.close) {
      const openMin = parseMinutes(today.open);
      const closeMin = parseMinutes(today.close);
      if (nowMin >= openMin && nowMin < closeMin) {
        return { isOpen: true, text: `Aberto agora, até ${today.close}`, todayIndex: todayIdx };
      }
      if (nowMin < openMin) {
        return { isOpen: false, text: `Abre hoje às ${today.open}`, todayIndex: todayIdx };
      }
    }

    for (let offset = 1; offset <= 7; offset += 1) {
      const nextIdx = (todayIdx + offset) % 7;
      const nextDay = hours.find((h) => h.dayIndex === nextIdx);
      if (nextDay && nextDay.open) {
        const when = offset === 1 ? "amanhã" : nextDay.day.toLowerCase();
        return { isOpen: false, text: `Fechado agora. Abre ${when} às ${nextDay.open}`, todayIndex: todayIdx };
      }
    }

    return { isOpen: false, text: "Consulte horários no WhatsApp", todayIndex: todayIdx };
  }

  function initDemoDock(currentVersionId, theme) {
    const d = window.SALON_DATA;
    if (!d || !d.isDemo) return;

    const versions = d.versions;
    const idx = versions.findIndex((v) => v.id === currentVersionId);
    const prev = idx > 0 ? versions[idx - 1] : versions[versions.length - 1];
    const next = idx >= 0 && idx < versions.length - 1 ? versions[idx + 1] : versions[0];
    const isDark = theme === "dark";

    const style = document.createElement("style");
    style.textContent = `
      .demo-dock {
        position: fixed;
        left: 16px;
        bottom: 16px;
        z-index: 90;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 5px 7px;
        border-radius: 999px;
        background: ${isDark ? "rgba(24, 15, 18, 0.92)" : "rgba(255, 255, 255, 0.94)"};
        color: ${isDark ? "#F5EFE8" : "#1A1A1A"};
        border: 1px solid ${isDark ? "rgba(255,255,255,0.18)" : "rgba(20,20,20,0.14)"};
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: 13px;
        line-height: 1;
      }
      .demo-dock a,
      .demo-dock button {
        appearance: none;
        background: transparent;
        border: 0;
        color: inherit;
        text-decoration: none;
        font: inherit;
        padding: 7px 9px;
        border-radius: 999px;
        cursor: pointer;
        white-space: nowrap;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        transition: background-color 160ms cubic-bezier(0.22, 1, 0.36, 1), color 160ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .demo-dock a:hover,
      .demo-dock button:hover {
        background: ${isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.06)"};
      }
      .demo-dock a:focus-visible,
      .demo-dock button:focus-visible {
        outline: 2px solid ${isDark ? "#E5C287" : "#1A1A1A"};
        outline-offset: 2px;
      }
      .demo-dock button[aria-pressed="true"] {
        background: ${isDark ? "#F5EFE8" : "#1A1A1A"};
        color: ${isDark ? "#180F12" : "#FFFFFF"};
      }
      .demo-dock-sep {
        width: 1px;
        height: 16px;
        background: ${isDark ? "rgba(255,255,255,0.18)" : "rgba(20,20,20,0.14)"};
      }
      .demo-dock-step {
        padding: 0 4px;
        opacity: 0.78;
        font-variant-numeric: tabular-nums;
      }
      body.has-demo-dock .site-footer {
        padding-bottom: 88px;
      }
      body.show-editable-guides [data-editable] {
        outline: 1.5px dashed ${isDark ? "#F2C97D" : "#B42318"};
        outline-offset: 4px;
        position: relative;
      }
      body.show-editable-guides .hero[data-editable] {
        outline-offset: -4px;
      }
      body.show-editable-guides [data-editable]::after {
        content: attr(data-editable);
        position: absolute;
        top: -22px;
        left: 0;
        background: ${isDark ? "#F2C97D" : "#B42318"};
        color: ${isDark ? "#1A1412" : "#FFFFFF"};
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 11px;
        font-weight: 600;
        font-style: normal;
        letter-spacing: 0;
        text-transform: none;
        line-height: 1.2;
        padding: 3px 7px;
        border-radius: 4px;
        white-space: nowrap;
        pointer-events: none;
        z-index: 45;
      }
      body.show-editable-guides .hero[data-editable]::after {
        top: 82px;
        right: 20px;
        left: auto;
      }
      @media (max-width: 720px) {
        .demo-dock {
          left: 12px;
          bottom: 78px;
          padding: 4px 6px;
          font-size: 12px;
        }
        .demo-dock a,
        .demo-dock button {
          padding: 6px 7px;
        }
        .demo-dock-hide-sm {
          display: none !important;
        }
      }
    `;
    document.head.appendChild(style);
    document.body.classList.add("has-demo-dock");

    const nav = document.createElement("nav");
    nav.className = "demo-dock";
    nav.setAttribute("aria-label", "Navegação dos protótipos");
    nav.innerHTML = `
      <a href="../index.html" title="Voltar para as 6 versões">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
        <span>6 versões</span>
      </a>
      <span class="demo-dock-sep" aria-hidden="true"></span>
      <a href="../${prev.id}/index.html" aria-label="Versão anterior: ${prev.title}" title="Anterior: ${prev.title}">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
      </a>
      <span class="demo-dock-step">${idx + 1}/6</span>
      <a href="../${next.id}/index.html" aria-label="Próxima versão: ${next.title}" title="Próxima: ${next.title}">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
      </a>
      <span class="demo-dock-sep demo-dock-hide-sm" aria-hidden="true"></span>
      <button type="button" class="demo-dock-hide-sm" id="toggle-editable-btn" aria-pressed="false" title="Mostrar quais textos e fotos podem ser trocados">
        Campos editáveis
      </button>
    `;
    document.body.appendChild(nav);

    const btn = nav.querySelector("#toggle-editable-btn");
    if (btn) {
      btn.addEventListener("click", () => {
        const active = document.body.classList.toggle("show-editable-guides");
        btn.setAttribute("aria-pressed", String(active));
      });
    }
  }

  return {
    whatsappUrl,
    whatsappServicesUrl,
    googleMapsUrl,
    wazeUrl,
    getOpenStatus,
    initDemoDock,
  };
})();
