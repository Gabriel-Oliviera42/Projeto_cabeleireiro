(function () {
  const data = window.SALON_DATA;
  const helpers = window.SalonHelpers;
  if (!data || !helpers) return;

  document.title = `${data.brand.studioName} | Folha e Brilho`;
  document.getElementById("brand-wordmark").textContent = data.brand.studioName;
  document.getElementById("hero-copy").textContent = data.brand.subtitle;
  document.getElementById("price-footnote").textContent = data.priceFootnote;
  document.getElementById("summary-policy").textContent = data.contact.bookingPolicy;

  const checklist = document.getElementById("service-checklist");
  const allOptions = [
    ...data.services.map((s) => ({
      id: s.id,
      name: s.name,
      description: s.description,
      meta: `Média de ${s.duration}`,
      price: s.priceFrom,
    })),
    ...data.practiceServices.items.map((p) => ({
      id: p.id,
      name: p.name,
      description: "Atendimento com tempo extra enquanto aperfeiçoo a técnica.",
      meta: p.duration,
      price: p.price,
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

    const ctaLabel = names.length === 0 ? "Chamar no WhatsApp" : `Enviar ${names.length} ${names.length === 1 ? "item" : "itens"} no WhatsApp`;
    document.getElementById("summary-cta-label").textContent = ctaLabel;
    document.getElementById("mobile-cta-label").textContent = ctaLabel;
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
    });
    checklist.appendChild(label);
  });

  updateSummary();

  document.getElementById("care-text").textContent = data.story.paragraphs[1];
  document.getElementById("practice-inline").textContent = data.practiceServices.note;

  const faqList = document.getElementById("faq-list");
  data.faq.forEach((item, index) => {
    const details = document.createElement("details");
    details.className = "faq-item";
    if (index === 0) details.open = true;
    details.innerHTML = `
      <summary>
        <span>${item.question}</span>
        <svg class="faq-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      </summary>
      <p class="faq-answer">${item.answer}</p>
    `;
    faqList.appendChild(details);
  });

  const status = helpers.getOpenStatus();
  const hoursList = document.getElementById("hours-list");
  data.hours.forEach((row) => {
    const div = document.createElement("div");
    div.className = `hours-row${row.dayIndex === status.todayIndex ? " is-today" : ""}`;
    div.innerHTML = `<dt>${row.day}</dt><dd>${row.label}</dd>`;
    hoursList.appendChild(div);
  });

  document.getElementById("location-line").textContent = `${data.brand.neighborhood}, ${data.brand.cityState}`;
  document.getElementById("privacy-line").textContent = data.brand.privacyNote;
  document.getElementById("phone-line").textContent = `WhatsApp: ${data.contact.phoneDisplay}`;

  const payList = document.getElementById("pay-list");
  data.payments.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = p;
    payList.appendChild(li);
  });

  document.getElementById("footer-brand").textContent = `${data.brand.studioName}, ${data.brand.cityState}`;
  document.getElementById("footer-demo").textContent = data.isDemo ? data.demoNotice : data.contact.instagramHandle;

  const header = document.getElementById("site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  helpers.initDemoDock("v3-folha-e-brilho", "light");
})();
