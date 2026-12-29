(function () {
  const data = window.SALON_DATA;
  const helpers = window.SalonHelpers;
  if (!data || !helpers) return;

  const wa = helpers.whatsappUrl();
  document.title = `${data.brand.studioName} | Fio e Forma`;
  document.getElementById("brand-wordmark").textContent = data.brand.studioName;
  const headerPhone = document.getElementById("header-phone");
  headerPhone.textContent = data.contact.phoneDisplay;
  headerPhone.href = wa;

  document.getElementById("poster-sub").textContent = data.brand.subtitle;
  document.getElementById("top-whatsapp").href = wa;
  document.getElementById("mobile-whatsapp").href = wa;

  const servicesList = document.getElementById("services-list");
  data.services.forEach((srv) => {
    const li = document.createElement("li");
    li.className = "clean-item";
    li.innerHTML = `
      <div>
        <span class="clean-name">${srv.name}</span>
        <span class="clean-desc">${srv.description}</span>
      </div>
      <div class="clean-price">
        <span>${srv.priceFrom}</span>
        <span class="clean-dur">${srv.duration}</span>
      </div>
    `;
    servicesList.appendChild(li);
  });

  document.getElementById("price-footnote").textContent = data.priceFootnote;
  document.getElementById("practice-heading").textContent = data.practiceServices.heading;
  document.getElementById("practice-note").textContent = data.practiceServices.note;

  const statusEl = document.getElementById("status-line");
  const hoursList = document.getElementById("hours-list");
  helpers.onClockChange((status) => {
    statusEl.textContent = status.text;
    statusEl.classList.toggle("is-open", status.isOpen);
    helpers.renderHoursList(hoursList, status);
  });
  document.getElementById("booking-note").textContent = `${data.contact.bookingPolicy} ${data.contact.walkInNote}`;

  const area = helpers.formatArea();
  document.getElementById("local-area").textContent = `${data.brand.streetAddress}, ${area}`;
  document.getElementById("local-privacy").textContent = data.brand.addressReference;
  document.getElementById("local-phone").textContent = `WhatsApp: ${data.contact.phoneDisplay}`;
  document.getElementById("local-maps").href = helpers.googleMapsUrl(true);
  document.getElementById("local-waze").href = helpers.wazeUrl(true);
  document.getElementById("local-payments").textContent = data.payments.join(", ") + ".";
  const insta = document.getElementById("local-insta");
  insta.textContent = data.contact.instagramHandle;
  insta.href = data.contact.instagramUrl;

  document.getElementById("footer-brand").textContent = `${data.brand.studioName}, ${data.brand.ownerFullName}, ${area}`;
  document.getElementById("footer-demo").textContent = data.isDemo ? data.demoNotice : data.contact.instagramHandle;

  // Accessible keyboard-navigable tabs + on-demand interactive map load
  const mapCanvas = document.getElementById("local-map-canvas");
  let mapController = null;
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  function activateTab(nextTab, moveFocus) {
    tabs.forEach((tab) => {
      const active = tab === nextTab;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute("aria-controls"));
      if (panel) panel.hidden = !active;
    });
    if (nextTab.id === "tab-local" && mapCanvas) {
      if (!mapController) {
        mapController = helpers.renderInteractiveMap(mapCanvas, {
          title: data.brand.studioName,
          pinFill: "#C4162C",
          pinStroke: "#FFFFFF",
          pinDot: "#FFFFFF",
        });
      } else {
        setTimeout(() => mapController.refresh(), 40);
      }
    }
    if (moveFocus) nextTab.focus();
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activateTab(tab, false));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        activateTab(tabs[(idx + 1) % tabs.length], true);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        activateTab(tabs[(idx - 1 + tabs.length) % tabs.length], true);
      } else if (e.key === "Home") {
        e.preventDefault();
        activateTab(tabs[0], true);
      } else if (e.key === "End") {
        e.preventDefault();
        activateTab(tabs[tabs.length - 1], true);
      }
    });
  });

  helpers.initDemoDock("v6-fio-e-forma", "light");
})();
