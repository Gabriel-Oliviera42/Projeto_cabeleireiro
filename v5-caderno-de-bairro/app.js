(function () {
  const data = window.SALON_DATA;
  const helpers = window.SalonHelpers;
  if (!data || !helpers) return;

  const wa = helpers.whatsappUrl();
  document.title = `${data.brand.studioName} | Caderno de Bairro`;
  document.getElementById("brand-wordmark").textContent = data.brand.shortWordmark;
  document.getElementById("page-title").textContent = data.brand.studioName;
  document.getElementById("masthead-subtitle").textContent = data.brand.subtitle;
  document.getElementById("top-whatsapp").href = wa;
  document.getElementById("mobile-whatsapp").href = wa;

  const area = helpers.formatArea();
  document.getElementById("addr-street").textContent = data.brand.streetAddress;
  document.getElementById("addr-neighborhood").textContent = data.brand.postalCode ? `${area}, CEP ${data.brand.postalCode}` : area;
  document.getElementById("addr-ref").textContent = data.brand.addressReference;
  document.getElementById("addr-phone").textContent = `WhatsApp: ${data.contact.phoneDisplay}`;
  document.getElementById("maps-link").href = helpers.googleMapsUrl(true);
  document.getElementById("waze-link").href = helpers.wazeUrl(true);
  helpers.renderInteractiveMap(document.getElementById("maps-canvas"), {
    title: data.brand.studioName,
    pinFill: "#B5462A",
    pinStroke: "#FAF5ED",
    pinDot: "#FAF5ED",
  });

  document.getElementById("booking-policy").textContent = data.contact.bookingPolicy;

  const tbody = document.getElementById("services-tbody");
  data.services.forEach((srv) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>
        <span class="srv-title">${srv.name}</span>
        <span class="srv-sub">${srv.description}</span>
      </td>
      <td class="srv-time">${srv.duration}</td>
      <td class="num srv-val">${srv.priceFrom}</td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById("price-footnote").textContent = data.priceFootnote;

  document.getElementById("practice-heading").textContent = data.practiceServices.heading;
  document.getElementById("practice-note").textContent = data.practiceServices.note;
  document.getElementById("practice-cta-label").textContent = data.practiceServices.ctaLabel;
  document.getElementById("practice-whatsapp").href = helpers.whatsappUrl(data.practiceServices.ctaMessage);

  const practiceList = document.getElementById("practice-list");
  data.practiceServices.items.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${item.name}</span><span>${item.price}</span>`;
    practiceList.appendChild(li);
  });

  const hoursList = document.getElementById("hours-list");
  helpers.onClockChange((status) => helpers.renderHoursList(hoursList, status));

  const payList = document.getElementById("payments-list");
  data.payments.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = p;
    payList.appendChild(li);
  });

  document.getElementById("walkin-note").textContent = data.contact.walkInNote;
  document.getElementById("story-short").textContent = data.story.paragraphs[0];

  document.getElementById("footer-brand").textContent = `${data.brand.studioName}, ${data.brand.ownerFullName}, ${helpers.formatFullAddress()}`;
  document.getElementById("footer-demo").textContent = data.isDemo ? data.demoNotice : data.contact.instagramHandle;

  helpers.initDemoDock("v5-caderno-de-bairro", "light");
})();
