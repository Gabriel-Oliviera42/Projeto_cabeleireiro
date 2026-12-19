(function () {
  const data = window.SALON_DATA;
  const helpers = window.SalonHelpers;
  if (!data || !helpers) return;

  const wa = helpers.whatsappUrl();
  document.title = `${data.brand.studioName} | ${data.brand.neighborhood}`;
  document.getElementById("brand-wordmark").textContent = data.brand.studioName;
  document.getElementById("hero-title").textContent = data.brand.tagline;
  document.getElementById("hero-subtitle").textContent = data.brand.subtitle;
  document.getElementById("hero-whatsapp").href = wa;
  document.getElementById("mobile-whatsapp").href = wa;
  document.getElementById("footer-whatsapp").href = helpers.whatsappUrl(
    `Oi, ${data.brand.ownerFirstName}! Vi seu site e queria ver um horário e confirmar o endereço.`
  );

  document.getElementById("booking-policy").textContent = data.contact.bookingPolicy;

  const serviceList = document.getElementById("service-list");
  data.services.forEach((srv) => {
    const li = document.createElement("li");
    li.className = "service-item";
    li.innerHTML = `
      <div class="service-row">
        <span class="service-name">${srv.name}</span>
        <span class="service-leader" aria-hidden="true"></span>
        <span class="service-price">${srv.priceFrom}</span>
      </div>
      <p class="service-desc">${srv.description}</p>
      <span class="service-meta">Duração média: ${srv.duration}</span>
    `;
    serviceList.appendChild(li);
  });

  document.getElementById("price-footnote").textContent = data.priceFootnote;

  document.getElementById("practice-heading").textContent = data.practiceServices.heading;
  document.getElementById("practice-note").textContent = data.practiceServices.note;
  const practiceList = document.getElementById("practice-list");
  data.practiceServices.items.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${item.name}</span><span>${item.price}</span>`;
    practiceList.appendChild(li);
  });

  document.getElementById("story-heading").textContent = data.story.title;
  const storyWrap = document.getElementById("story-paragraphs");
  data.story.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    storyWrap.appendChild(p);
  });
  document.getElementById("story-quote").textContent = data.story.quote;
  document.getElementById("story-signature").textContent = `${data.brand.ownerFullName}, ${data.brand.neighborhood}`;

  const status = helpers.getOpenStatus();
  const hoursList = document.getElementById("hours-list");
  data.hours.forEach((row) => {
    const wrap = document.createElement("div");
    wrap.className = `hours-row${row.dayIndex === status.todayIndex ? " is-today" : ""}`;
    wrap.innerHTML = `<dt>${row.day}</dt><dd>${row.label}</dd>`;
    hoursList.appendChild(wrap);
  });

  document.getElementById("walkin-note").textContent = data.contact.walkInNote;
  document.getElementById("location-area").textContent = `${data.brand.neighborhood}, ${data.brand.cityState}`;
  document.getElementById("privacy-note").textContent = data.brand.privacyNote;
  document.getElementById("phone-line").textContent = `WhatsApp: ${data.contact.phoneDisplay}`;
  document.getElementById("payments-line").textContent = `Pagamentos aceitos: ${data.payments.join(", ")}.`;

  document.getElementById("footer-brand").textContent = `${data.brand.studioName}, ${data.brand.cityState}`;
  document.getElementById("footer-demo-note").textContent = data.isDemo ? data.demoNotice : data.contact.instagramHandle;

  const header = document.getElementById("site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  helpers.initDemoDock("v1-luz-da-manha", "light");
})();
