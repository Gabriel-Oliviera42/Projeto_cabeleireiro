(function () {
  const data = window.SALON_DATA;
  const helpers = window.SalonHelpers;
  if (!data || !helpers) return;

  const wa = helpers.whatsappUrl();
  document.title = `${data.brand.studioName} | Sol de Sábado`;
  document.getElementById("brand-wordmark").textContent = data.brand.shortWordmark;
  document.getElementById("hero-whatsapp").href = wa;
  document.getElementById("visit-whatsapp").href = wa;
  document.getElementById("mobile-whatsapp").href = wa;

  const area = helpers.formatArea();
  const statusEl = document.getElementById("live-status");
  const hoursList = document.getElementById("hours-list");
  helpers.onClockChange((status) => {
    statusEl.textContent = `${status.text}, em ${area}.`;
    statusEl.classList.toggle("is-open", status.isOpen);
    helpers.renderHoursList(hoursList, status);
  });

  document.getElementById("insta-handle").textContent = data.contact.instagramHandle;
  document.getElementById("insta-link").href = data.contact.instagramUrl;
  document.getElementById("booking-policy").textContent = data.contact.bookingPolicy;

  const servicesWrap = document.getElementById("services-list");
  data.services.forEach((srv) => {
    const el = document.createElement("article");
    el.className = "srv-row";
    el.innerHTML = `
      <div class="srv-top">
        <span class="srv-name">${srv.name}</span>
        <span class="srv-price">${srv.priceFrom}</span>
      </div>
      <p class="srv-desc">${srv.description}</p>
      <span class="srv-dur">Média de ${srv.duration}</span>
    `;
    servicesWrap.appendChild(el);
  });

  document.getElementById("price-footnote").textContent = data.priceFootnote;
  document.getElementById("practice-heading").textContent = data.practiceServices.heading;
  document.getElementById("practice-note").textContent = data.practiceServices.note;

  document.getElementById("location-address").textContent = helpers.formatFullAddress();
  document.getElementById("location-text").textContent = `${data.brand.addressReference} ${data.contact.walkInNote}`;
  document.getElementById("maps-link").href = helpers.googleMapsUrl(true);
  document.getElementById("phone-display").textContent = `WhatsApp: ${data.contact.phoneDisplay}`;
  document.getElementById("payments-text").textContent = `Aceitamos: ${data.payments.join(", ")}.`;

  document.getElementById("footer-brand").textContent = `${data.brand.studioName}, ${data.brand.ownerFullName}, ${area}`;
  document.getElementById("footer-demo").textContent = data.isDemo ? data.demoNotice : data.contact.instagramHandle;

  const header = document.getElementById("site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  helpers.initDemoDock("v2-sol-de-sabado", "light");
})();
