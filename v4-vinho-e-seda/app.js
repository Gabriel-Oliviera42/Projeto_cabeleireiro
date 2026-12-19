(function () {
  const data = window.SALON_DATA;
  const helpers = window.SalonHelpers;
  if (!data || !helpers) return;

  const wa = helpers.whatsappUrl();
  document.title = `${data.brand.studioName} | Vinho e Seda`;
  document.getElementById("brand-wordmark").textContent = data.brand.studioName;
  document.getElementById("hero-subtitle").textContent = data.brand.subtitle;
  document.getElementById("hero-whatsapp").href = wa;
  document.getElementById("mobile-whatsapp").href = wa;
  document.getElementById("footer-whatsapp").href = wa;
  document.getElementById("events-whatsapp").href = helpers.whatsappUrl(
    `Oi, ${data.brand.ownerFirstName}! Gostaria de consultar horário e valor para escova e ondas para um evento.`
  );
  document.getElementById("booking-policy").textContent = data.contact.bookingPolicy;

  const menuList = document.getElementById("menu-list");
  data.services.forEach((srv) => {
    const li = document.createElement("li");
    li.className = "menu-item";
    const srvUrl = helpers.whatsappUrl(
      `Oi, ${data.brand.ownerFirstName}! Queria consultar o valor e os horários para ${srv.name}.`
    );
    li.innerHTML = `
      <a class="menu-link" href="${srvUrl}" target="_blank" rel="noopener noreferrer">
        <span>
          <span class="menu-name">${srv.name}</span>
          <span class="menu-desc">${srv.description}</span>
          <span class="menu-meta">Duração média: ${srv.duration}</span>
        </span>
        <span class="menu-action">
          <span>Consultar valor</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </span>
      </a>
    `;
    menuList.appendChild(li);
  });

  document.getElementById("practice-heading").textContent = data.practiceServices.heading;
  document.getElementById("practice-note").textContent = data.practiceServices.note;

  const status = helpers.getOpenStatus();
  const hoursList = document.getElementById("hours-list");
  data.hours.forEach((row) => {
    const div = document.createElement("div");
    div.className = `hours-row${row.dayIndex === status.todayIndex ? " is-today" : ""}`;
    div.innerHTML = `<dt>${row.day}</dt><dd>${row.label}</dd>`;
    hoursList.appendChild(div);
  });

  document.getElementById("location-area").textContent = `${data.brand.neighborhood}, ${data.brand.cityState}`;
  document.getElementById("privacy-note").textContent = data.brand.privacyNote;
  document.getElementById("phone-line").textContent = `WhatsApp: ${data.contact.phoneDisplay}`;
  document.getElementById("payments-line").textContent = `Pagamentos: ${data.payments.join(", ")}.`;

  document.getElementById("footer-brand").textContent = `${data.brand.studioName}, ${data.brand.cityState}`;
  document.getElementById("footer-demo").textContent = data.isDemo ? data.demoNotice : data.contact.instagramHandle;

  const header = document.getElementById("site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  helpers.initDemoDock("v4-vinho-e-seda", "dark");
})();
