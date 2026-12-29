/**
 * Utilitários compartilhados por todas as 6 versões:
 * - Formatação de endereço e links de WhatsApp, Google Maps, Waze e mapa embed
 * - Cálculo de horário no fuso de Brasília (America/Sao_Paulo)
 * - Simulador de horário na barra de demonstração (quando isDemo === true)
 * - Barra discreta de navegação e modo "Campos editáveis"
 */
window.SalonHelpers = (function () {
  const SIM_STORAGE_KEY = "salon_demo_simulated_clock_v1";
  const WEEKDAY_MAP = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const DAY_SHORT_PT = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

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

  function formatArea() {
    const b = window.SALON_DATA.brand;
    return [b.neighborhood, b.cityState].filter(Boolean).join(", ");
  }

  function formatFullAddress() {
    const b = window.SALON_DATA.brand;
    return [b.streetAddress, b.neighborhood, b.cityState].filter(Boolean).join(", ");
  }

  function googleMapsUrl(includeStreet) {
    const b = window.SALON_DATA.brand;
    const query = includeStreet ? b.mapsQuery || formatFullAddress() : formatArea();
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  function googleMapsEmbedUrl(includeStreet) {
    const b = window.SALON_DATA.brand;
    const query = includeStreet ? b.mapsQuery || formatFullAddress() : formatArea();
    return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  }

  function wazeUrl(includeStreet) {
    const b = window.SALON_DATA.brand;
    const query = includeStreet ? formatFullAddress() : formatArea();
    return `https://waze.com/ul?q=${encodeURIComponent(query)}`;
  }

  function parseMinutes(hhmm) {
    if (!hhmm) return null;
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  }

  function readSimulatedClock() {
    if (!window.SALON_DATA || !window.SALON_DATA.isDemo) return null;
    try {
      const raw = window.sessionStorage.getItem(SIM_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (
        typeof parsed.dayIndex === "number" &&
        parsed.dayIndex >= 0 &&
        parsed.dayIndex <= 6 &&
        typeof parsed.time === "string" &&
        /^\d{2}:\d{2}$/.test(parsed.time)
      ) {
        return parsed;
      }
    } catch (_) {
      return null;
    }
    return null;
  }

  function setSimulatedClock(sim) {
    try {
      if (!sim) {
        window.sessionStorage.removeItem(SIM_STORAGE_KEY);
      } else {
        window.sessionStorage.setItem(SIM_STORAGE_KEY, JSON.stringify(sim));
      }
    } catch (_) {
      // Ignore storage restrictions
    }
    window.dispatchEvent(new CustomEvent("salon:clockchange"));
  }

  function getSalonClock() {
    const sim = readSimulatedClock();
    if (sim) {
      return {
        dayIndex: sim.dayIndex,
        minutes: parseMinutes(sim.time),
        timeLabel: sim.time,
        isSimulated: true,
        simLabel: `${DAY_SHORT_PT[sim.dayIndex]}, ${sim.time}`,
      };
    }

    const tz = (window.SALON_DATA && window.SALON_DATA.timezone) || "America/Sao_Paulo";
    const now = new Date();
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(now);
      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      const h = Number(map.hour) % 24;
      const m = Number(map.minute);
      const dayIndex = WEEKDAY_MAP[map.weekday] ?? now.getDay();
      return {
        dayIndex,
        minutes: h * 60 + m,
        timeLabel: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`,
        isSimulated: false,
        simLabel: null,
      };
    } catch (_) {
      const h = now.getHours();
      const m = now.getMinutes();
      return {
        dayIndex: now.getDay(),
        minutes: h * 60 + m,
        timeLabel: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`,
        isSimulated: false,
        simLabel: null,
      };
    }
  }

  function getOpenStatus() {
    const hours = window.SALON_DATA.hours;
    const clock = getSalonClock();
    const todayIdx = clock.dayIndex;
    const nowMin = clock.minutes;
    const today = hours.find((h) => h.dayIndex === todayIdx);
    const suffix = clock.isSimulated ? ` (simulado: ${clock.simLabel})` : "";

    if (today && today.open && today.close) {
      const openMin = parseMinutes(today.open);
      const closeMin = parseMinutes(today.close);
      if (nowMin >= openMin && nowMin < closeMin) {
        return {
          isOpen: true,
          state: "open",
          text: `Aberto agora, até ${today.close}${suffix}`,
          todayIndex: todayIdx,
          todayTag: "aberto agora",
          isSimulated: clock.isSimulated,
          simLabel: clock.simLabel,
        };
      }
      if (nowMin < openMin) {
        return {
          isOpen: false,
          state: "before_open",
          text: `Fechado agora. Abre hoje às ${today.open}${suffix}`,
          todayIndex: todayIdx,
          todayTag: `abre às ${today.open}`,
          isSimulated: clock.isSimulated,
          simLabel: clock.simLabel,
        };
      }
    }

    const isClosedDay = !today || !today.open;
    for (let offset = 1; offset <= 7; offset += 1) {
      const nextIdx = (todayIdx + offset) % 7;
      const nextDay = hours.find((h) => h.dayIndex === nextIdx);
      if (nextDay && nextDay.open) {
        const when = offset === 1 ? "amanhã" : nextDay.day.toLowerCase();
        return {
          isOpen: false,
          state: isClosedDay ? "closed_day" : "closed_today",
          text: `${isClosedDay ? "Fechado hoje" : "Fechado agora"}. Abre ${when} às ${nextDay.open}${suffix}`,
          todayIndex: todayIdx,
          todayTag: isClosedDay ? "hoje" : "encerrado",
          isSimulated: clock.isSimulated,
          simLabel: clock.simLabel,
        };
      }
    }

    return {
      isOpen: false,
      state: "closed_day",
      text: "Consulte horários no WhatsApp",
      todayIndex: todayIdx,
      todayTag: "",
      isSimulated: clock.isSimulated,
      simLabel: clock.simLabel,
    };
  }

  function renderHoursList(dlElement, status) {
    if (!dlElement) return;
    const hours = window.SALON_DATA.hours;
    const current = status || getOpenStatus();
    dlElement.innerHTML = "";
    hours.forEach((row) => {
      const isToday = row.dayIndex === current.todayIndex;
      const stateClass = isToday ? (current.isOpen ? " is-today is-open" : " is-today is-closed") : "";
      const tagHtml = isToday && current.todayTag ? ` <span class="day-tag">(${current.todayTag})</span>` : "";
      const wrap = document.createElement("div");
      wrap.className = `hours-row${stateClass}`;
      wrap.innerHTML = `<dt>${row.day}</dt><dd>${row.label}${tagHtml}</dd>`;
      dlElement.appendChild(wrap);
    });
  }

  function onClockChange(callback) {
    callback(getOpenStatus());
    window.addEventListener("salon:clockchange", () => callback(getOpenStatus()));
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
      .hours-row .day-tag {
        font-size: 0.875em;
        font-weight: 500;
        opacity: 0.88;
        white-space: nowrap;
      }
      .hours-row.is-today.is-closed dt {
        opacity: 0.72;
        font-weight: 500;
      }
      .hours-row.is-today.is-closed dd {
        opacity: 0.68;
      }
      .demo-dock-wrap {
        position: fixed;
        left: 16px;
        bottom: 16px;
        z-index: 90;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      .demo-dock {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 5px 7px;
        border-radius: 999px;
        background: ${isDark ? "rgba(24, 15, 18, 0.94)" : "rgba(255, 255, 255, 0.95)"};
        color: ${isDark ? "#F5EFE8" : "#1A1A1A"};
        border: 1px solid ${isDark ? "rgba(255,255,255,0.2)" : "rgba(20,20,20,0.16)"};
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.16);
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
      .demo-dock button[aria-pressed="true"],
      .demo-dock button.is-sim-active {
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
      .demo-clock-popover {
        position: absolute;
        left: 0;
        bottom: calc(100% + 10px);
        width: min(290px, calc(100vw - 24px));
        background: ${isDark ? "#1F1216" : "#FFFFFF"};
        color: ${isDark ? "#F5EFE8" : "#1A1A1A"};
        border: 1px solid ${isDark ? "rgba(255,255,255,0.22)" : "rgba(20,20,20,0.18)"};
        border-radius: 14px;
        padding: 14px;
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.22);
        font-size: 13px;
        line-height: 1.4;
      }
      .demo-clock-popover[hidden] {
        display: none;
      }
      .demo-clock-title {
        margin: 0 0 10px;
        font-size: 13px;
        font-weight: 700;
      }
      .demo-clock-presets {
        display: grid;
        gap: 6px;
        margin-bottom: 12px;
      }
      .demo-clock-presets button {
        appearance: none;
        width: 100%;
        text-align: left;
        border: 1px solid ${isDark ? "rgba(255,255,255,0.16)" : "rgba(20,20,20,0.14)"};
        background: transparent;
        color: inherit;
        font: inherit;
        padding: 7px 10px;
        border-radius: 8px;
        cursor: pointer;
        transition: background-color 140ms ease, border-color 140ms ease;
      }
      .demo-clock-presets button:hover {
        background: ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.04)"};
      }
      .demo-clock-presets button.is-active {
        background: ${isDark ? "#DFBA83" : "#1A1A1A"};
        color: ${isDark ? "#180F12" : "#FFFFFF"};
        border-color: transparent;
        font-weight: 600;
      }
      .demo-clock-custom {
        display: grid;
        grid-template-columns: 1fr auto;
        gap: 8px;
        padding-top: 10px;
        border-top: 1px solid ${isDark ? "rgba(255,255,255,0.14)" : "rgba(20,20,20,0.12)"};
      }
      .demo-clock-custom select,
      .demo-clock-custom input {
        font: inherit;
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid ${isDark ? "rgba(255,255,255,0.2)" : "rgba(20,20,20,0.2)"};
        background: ${isDark ? "#150B0E" : "#F8F8F8"};
        color: inherit;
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
        .demo-dock-wrap {
          left: 12px;
          bottom: 78px;
        }
        .demo-dock {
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

    const wrap = document.createElement("div");
    wrap.className = "demo-dock-wrap";
    wrap.innerHTML = `
      <div class="demo-clock-popover" id="demo-clock-popover" role="dialog" aria-label="Simular horário" hidden>
        <p class="demo-clock-title">Testar horário (Brasília)</p>
        <div class="demo-clock-presets" id="demo-clock-presets">
          <button type="button" data-preset="real">Horário real agora</button>
          <button type="button" data-day="5" data-time="14:00">Sexta, 14:00 (aberto)</button>
          <button type="button" data-day="5" data-time="21:30">Sexta, 21:30 (encerrado)</button>
          <button type="button" data-day="6" data-time="08:00">Sábado, 08:00 (antes de abrir)</button>
          <button type="button" data-day="0" data-time="11:00">Domingo, 11:00 (dia fechado)</button>
        </div>
        <div class="demo-clock-custom">
          <select id="demo-clock-day" aria-label="Dia da semana">
            <option value="1">Segunda-feira</option>
            <option value="2">Terça-feira</option>
            <option value="3">Quarta-feira</option>
            <option value="4">Quinta-feira</option>
            <option value="5">Sexta-feira</option>
            <option value="6">Sábado</option>
            <option value="0">Domingo</option>
          </select>
          <input type="time" id="demo-clock-time" value="14:00" aria-label="Hora" />
        </div>
      </div>
      <nav class="demo-dock" aria-label="Navegação dos protótipos">
        <a href="../index.html" title="Voltar para as ${versions.length} versões">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
          <span>${versions.length} versões</span>
        </a>
        <span class="demo-dock-sep" aria-hidden="true"></span>
        <a href="../${prev.id}/index.html" aria-label="Versão anterior: ${prev.title}" title="Anterior: ${prev.title}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
        </a>
        <span class="demo-dock-step">${idx + 1}/${versions.length}</span>
        <a href="../${next.id}/index.html" aria-label="Próxima versão: ${next.title}" title="Próxima: ${next.title}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
        </a>
        <span class="demo-dock-sep demo-dock-hide-sm" aria-hidden="true"></span>
        <a href="../logos/index.html" class="demo-dock-hide-sm" title="Ver protótipos de logos">
          <span>Logos</span>
        </a>
        <span class="demo-dock-sep" aria-hidden="true"></span>
        <button type="button" id="toggle-clock-btn" aria-expanded="false" aria-controls="demo-clock-popover" title="Simular outro dia e horário">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span class="demo-dock-hide-sm" id="clock-btn-label">Horário</span>
        </button>
        <span class="demo-dock-sep demo-dock-hide-sm" aria-hidden="true"></span>
        <button type="button" class="demo-dock-hide-sm" id="toggle-editable-btn" aria-pressed="false" title="Mostrar quais textos e fotos podem ser trocados">
          Campos editáveis
        </button>
      </nav>
    `;
    document.body.appendChild(wrap);

    const popover = wrap.querySelector("#demo-clock-popover");
    const clockBtn = wrap.querySelector("#toggle-clock-btn");
    const clockLabel = wrap.querySelector("#clock-btn-label");
    const daySelect = wrap.querySelector("#demo-clock-day");
    const timeInput = wrap.querySelector("#demo-clock-time");
    const presetBtns = Array.from(wrap.querySelectorAll("#demo-clock-presets button"));

    function syncClockUi() {
      const sim = readSimulatedClock();
      clockBtn.classList.toggle("is-sim-active", Boolean(sim));
      clockLabel.textContent = sim ? `${DAY_SHORT_PT[sim.dayIndex]} ${sim.time}` : "Horário";
      presetBtns.forEach((b) => {
        const isReal = b.dataset.preset === "real";
        const active = isReal ? !sim : Boolean(sim && Number(b.dataset.day) === sim.dayIndex && b.dataset.time === sim.time);
        b.classList.toggle("is-active", active);
      });
      if (sim) {
        daySelect.value = String(sim.dayIndex);
        timeInput.value = sim.time;
      } else {
        const real = getSalonClock();
        daySelect.value = String(real.dayIndex);
        timeInput.value = real.timeLabel;
      }
    }

    clockBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = popover.hidden;
      popover.hidden = !willOpen;
      clockBtn.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) syncClockUi();
    });

    presetBtns.forEach((b) => {
      b.addEventListener("click", () => {
        if (b.dataset.preset === "real") {
          setSimulatedClock(null);
        } else {
          setSimulatedClock({ dayIndex: Number(b.dataset.day), time: b.dataset.time });
        }
        syncClockUi();
      });
    });

    const applyCustom = () => {
      if (timeInput.value) {
        setSimulatedClock({ dayIndex: Number(daySelect.value), time: timeInput.value });
        syncClockUi();
      }
    };
    daySelect.addEventListener("change", applyCustom);
    timeInput.addEventListener("change", applyCustom);

    document.addEventListener("click", (e) => {
      if (!popover.hidden && !wrap.contains(e.target)) {
        popover.hidden = true;
        clockBtn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !popover.hidden) {
        popover.hidden = true;
        clockBtn.setAttribute("aria-expanded", "false");
        clockBtn.focus();
      }
    });

    syncClockUi();

    const editBtn = wrap.querySelector("#toggle-editable-btn");
    if (editBtn) {
      editBtn.addEventListener("click", () => {
        const active = document.body.classList.toggle("show-editable-guides");
        editBtn.setAttribute("aria-pressed", String(active));
      });
    }
  }

  return {
    whatsappUrl,
    whatsappServicesUrl,
    formatArea,
    formatFullAddress,
    googleMapsUrl,
    googleMapsEmbedUrl,
    wazeUrl,
    getOpenStatus,
    renderHoursList,
    onClockChange,
    initDemoDock,
  };
})();
