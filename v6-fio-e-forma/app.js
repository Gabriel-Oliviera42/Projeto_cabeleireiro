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

  document.getElementById("poster-sub").textContent = `${data.brand.subtitle} ${data.brand.neighborhood}.`;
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

  const status = helpers.getOpenStatus();
  const statusEl = document.getElementById("status-line");
  statusEl.textContent = status.text;
  if (status.isOpen) statusEl.classList.add("is-open");

  const hoursList = document.getElementById("hours-list");
  data.hours.forEach((row) => {
    const div = document.createElement("div");
    div.className = `hours-row${row.dayIndex === status.todayIndex ? " is-today" : ""}`;
    div.innerHTML = `<dt>${row.day}</dt><dd>${row.label}</dd>`;
    hoursList.appendChild(div);
  });
  document.getElementById("booking-note").textContent = `${data.contact.bookingPolicy} ${data.contact.walkInNote}`;

  document.getElementById("local-area").textContent = `${data.brand.neighborhood}, ${data.brand.cityState}`;
  document.getElementById("local-privacy").textContent = data.brand.privacyNote;
  document.getElementById("local-phone").textContent = `WhatsApp: ${data.contact.phoneDisplay}`;
  document.getElementById("local-maps").href = helpers.googleMapsUrl(false);
  document.getElementById("local-payments").textContent = data.payments.join(", ") + ".";
  const insta = document.getElementById("local-insta");
  insta.textContent = data.contact.instagramHandle;
  insta.href = data.contact.instagramUrl;

  document.getElementById("footer-brand").textContent = `${data.brand.studioName}, ${data.brand.cityState}`;
  document.getElementById("footer-demo").textContent = data.isDemo ? data.demoNotice : data.contact.instagramHandle;

  // Accessible keyboard-navigable tabs
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  function activateTab(nextTab, moveFocus) {
    tabs.forEach((tab) => {
      const active = tab === nextTab;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute("aria-controls"));
      if (panel) panel.hidden = !active;
    });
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
