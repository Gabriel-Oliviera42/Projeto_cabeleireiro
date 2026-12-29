(function () {
  const data = window.SALON_DATA;
  const helpers = window.SalonHelpers;
  const logos = window.SALON_LOGOS;
  if (!data || !helpers || !logos) return;

  const officialLogo = logos[0];
  const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" role="img" aria-label="${officialLogo.name}"><g fill="currentColor">${officialLogo.svgInner}</g></svg>`;

  document.getElementById("header-logo").innerHTML = logoSvg;
  document.getElementById("hero-logo").innerHTML = logoSvg;
  document.getElementById("footer-logo").innerHTML = logoSvg;

  const area = helpers.formatArea();
  const displayName = data.brand.professionalName || data.brand.studioName;
  document.title = `${displayName} | ${data.brand.professionalTitle || "Cabeleireira Profissional"}`;
  document.getElementById("brand-wordmark").textContent = displayName;
  document.getElementById("hero-title").textContent = displayName;
  document.getElementById("hero-copy").textContent = `${data.brand.professionalTitle || "Cabeleireira profissional"}. ${data.brand.subtitle}`;
  document.getElementById("hero-cta-label").textContent = `Agendar · ${data.contact.phoneDisplay}`;

  const waDefault = helpers.whatsappUrl();
  document.getElementById("hero-whatsapp").href = waDefault;

  // Interactive service selector (feminine + practice services)
  const mainChecklist = document.getElementById("service-checklist");
  const practiceChecklist = document.getElementById("practice-checklist");
  const allOptions = [
    ...data.services.map((s) => ({
      id: s.id,
      name: s.name,
      description: s.description,
      meta: `Média de ${s.duration}`,
      price: s.priceFrom,
      group: "main",
    })),
    ...data.practiceServices.items.map((p) => ({
      id: p.id,
      name: p.name,
      description: "Valor inicial nesta fase de prática, com horário combinado.",
      meta: p.duration,
      price: p.price,
      group: "practice",
    })),
  ];

  const selected = new Set();

  function updateSummary() {
    const names = allOptions.filter((o) => selected.has(o.id)).map((o) => o.name);
    const url = helpers.whatsappServicesUrl(names);
    const preview =
      names.length === 0
        ? data.contact.defaultMessage
        : `Oi, ${data.brand.ownerFirstName}! Vi seu site e gostaria de agendar: ${
            names.length === 1 ? names[0] : `${names.slice(0, -1).join(", ")} e ${names[names.length - 1]}`
          }. Quais horários você tem disponíveis?`;

    document.getElementById("summary-preview").textContent = preview;
    document.getElementById("summary-whatsapp").href = url;
    document.getElementById("mobile-whatsapp").href = url;

    const ctaLabel =
      names.length === 0
        ? `Chamar no WhatsApp`
        : `Enviar ${names.length} ${names.length === 1 ? "item" : "itens"} no WhatsApp`;
    document.getElementById("summary-cta-label").textContent = ctaLabel;
    document.getElementById("mobile-cta-label").textContent =
      names.length === 0 ? `WhatsApp · ${data.contact.phoneDisplay}` : ctaLabel;
  }

  const mobileBar = document.getElementById("mobile-bar");
  function syncMobileBar() {
    if (!mobileBar) return;
    mobileBar.classList.toggle("is-visible", window.scrollY > 340 || selected.size > 0);
  }

  allOptions.forEach((opt) => {
    const label = document.createElement("label");
    label.className = "check-item";
    label.innerHTML = `
      <input type="checkbox" class="check-input" value="${opt.id}" />
      <span class="check-box" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </span>
      <span class="check-body">
        <span class="check-top">
          <span class="check-name">${opt.name}</span>
          <span class="check-price">${opt.price}</span>
        </span>
        <span class="check-desc">${opt.description}</span>
        <span class="check-dur">${opt.meta}</span>
      </span>
    `;
    const input = label.querySelector("input");
    input.addEventListener("change", () => {
      if (input.checked) {
        selected.add(opt.id);
        label.classList.add("is-selected");
      } else {
        selected.delete(opt.id);
        label.classList.remove("is-selected");
      }
      updateSummary();
      syncMobileBar();
    });
    (opt.group === "main" ? mainChecklist : practiceChecklist).appendChild(label);
  });

  updateSummary();

  document.getElementById("price-footnote").textContent = data.priceFootnote;
  document.getElementById("practice-heading").textContent = data.practiceServices.heading;
  document.getElementById("practice-note").textContent = data.practiceServices.note;
  document.getElementById("summary-phone").textContent = `WhatsApp: ${data.contact.phoneDisplay}`;
  document.getElementById("summary-policy").textContent = data.contact.bookingPolicy;

  // Story
  document.getElementById("space-heading").textContent = data.story.title;
  const storyWrap = document.getElementById("story-paragraphs");
  data.story.paragraphs.forEach((pText) => {
    const p = document.createElement("p");
    p.textContent = pText;
    storyWrap.appendChild(p);
  });
  document.getElementById("story-quote").textContent = data.story.quote;
  document.getElementById("story-signature").textContent = `${displayName} (${data.brand.ownerFullName}), ${area}`;

  // Live Brasília clock & hours (real time only on standalone site)
  const statusEl = document.getElementById("live-status");
  const hoursList = document.getElementById("hours-list");
  helpers.onClockChange(
    (status) => {
      statusEl.textContent = `${status.text}, em ${area}.`;
      statusEl.classList.toggle("is-open", status.isOpen);
      helpers.renderHoursList(hoursList, status);
    },
    { realTimeOnly: true }
  );

  document.getElementById("walkin-note").textContent = data.contact.walkInNote;
  document.getElementById("payments-line").textContent = `${data.payments.join(", ")}.`;

  document.getElementById("address-street").textContent = data.brand.streetAddress;
  document.getElementById("address-city").textContent = data.brand.postalCode ? `${area}, CEP ${data.brand.postalCode}` : area;
  document.getElementById("address-ref").textContent = data.brand.addressReference;
  document.getElementById("maps-link").href = helpers.googleMapsUrl(true);
  document.getElementById("waze-link").href = helpers.wazeUrl(true);
  helpers.renderInteractiveMap(document.getElementById("maps-canvas"), {
    title: displayName,
    pinFill: "#05190F",
    pinStroke: "#E3BE75",
    pinDot: "#E3BE75",
  });

  document.getElementById("footer-brand").textContent = `${displayName}, ${data.brand.professionalTitle || "Cabeleireira"}, ${area}`;
  document.getElementById("footer-demo").textContent = `Atendimento com hora marcada · ${data.contact.phoneDisplay}`;

  const header = document.getElementById("site-header");
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
    syncMobileBar();
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();
