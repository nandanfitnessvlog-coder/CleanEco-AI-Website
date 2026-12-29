/* Header, footer, floating WhatsApp button, back-to-top, contact buttons.
   Contact buttons in a page (legal note is added automatically):
     <div data-contact="whatsapp,messenger,instagram" data-message="Hi" data-label="Book on WhatsApp"></div> */
(function () {
  "use strict";
  var CE = window.CleanEco = window.CleanEco || {};
  var cfg = CE.config || {};
  // Resolve links from this script's location, so 404.html works at any URL depth.
  var root = new URL("../", document.currentScript.src).href;
  var name = cfg.businessName || "CleanEco";
  var defaultMsg = "Hi " + name + ", I would like to book a pickup.";

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function line(d) {
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>";
  }
  var chat = '<path d="M20.500 11.500a8.500 8.500 0 0 1-12.600 7.400L3.500 20.500l1.600-4.300A8.500 8.500 0 1 1 20.500 11.500Z"/>';
  var icons = {
    whatsapp: '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
    chat: line(chat),
    messenger: line('<path d="M12 3.500c-5 0-8.500 3.500-8.500 8 0 2.500 1.100 4.600 3 6v3l2.700-1.500c.9.300 1.800.4 2.800.4 5 0 8.500-3.400 8.500-7.900s-3.500-8-8.500-8Z"/><path d="m7.500 13.500 3-3 2.500 2 3.500-2.500"/>'),
    instagram: line('<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>'),
    leaf: line('<path d="M20 4C10 4 4 8 4 14.500 4 18 6.500 20 9.500 20 16 20 20 14 20 4Z"/><path d="M4 21c2-5 5-8 9-10.500"/>'),
    pin: line('<path d="M12 21s7-6 7-11.500a7 7 0 0 0-14 0C5 15 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>'),
    truck: line('<path d="M2.5 6h11v10.500h-11zM13.500 9.500h4l4 4v3h-8z"/><circle cx="7" cy="17.500" r="2" fill="#fff"/><circle cx="17" cy="17.500" r="2" fill="#fff"/>'),
    recycle: line('<path d="M4 11a8 8 0 0 1 14-4.500L20 9M20 4v5h-5M20 13a8 8 0 0 1-14 4.500L4 15M4 20v-5h5"/>'),
    book: line('<path d="M12 6.500C10 5 7 4.500 3.500 4.500v13.500c3.500 0 6.500.5 8.500 2 2-1.500 5-2 8.500-2V4.500C17 4.500 14 5 12 6.500ZM12 6.500V20"/>'),
    route: line('<circle cx="6" cy="18.500" r="2.500"/><circle cx="18" cy="5.500" r="2.500"/><path d="M8.500 18.500H16a3.250 3.250 0 0 0 0-6.500H8a3.250 3.250 0 0 1 0-6.500h7.500"/>'),
    grid: line('<rect x="3.500" y="4" width="17" height="16" rx="2.500"/><path d="M3.500 9.500h17M9.500 9.500V20"/>'),
    bot: line('<rect x="4" y="8" width="16" height="11.500" rx="3.500"/><path d="M12 8V4.500M9 13v1.500M15 13v1.500M1.800 12.500v3M22.200 12.500v3"/>'),
    shield: line('<path d="M12 3.500 5 6v5.500c0 4.500 3 7.500 7 9 4-1.500 7-4.500 7-9V6Z"/><path d="m9 12 2.200 2.200L15.200 10"/>'),
    cloud: line('<path d="M7 18.500a4.500 4.500 0 0 1-.6-8.960A6 6 0 0 1 18 10.500a4 4 0 0 1-.5 8Z"/>'),
    home: line('<path d="M4 11 12 4l8 7v8.500H4Z"/><path d="M9.500 19.500V14h5v5.500"/>'),
    user: line('<circle cx="12" cy="8.500" r="4"/><path d="M4.500 20.500c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/>'),
    phone: line('<path d="M6 3.500h3l1.500 4-2 1.500a12 12 0 0 0 6.500 6.500l1.500-2 4 1.500v3a2 2 0 0 1-2.200 2A17 17 0 0 1 4 5.700 2 2 0 0 1 6 3.500Z"/>'),
    mail: line('<rect x="3.500" y="5" width="17" height="14" rx="2.500"/><path d="m4 7 8 6 8-6"/>'),
    clock: line('<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>'),
    check: line('<path d="m5 12.500 4.500 4.500L19 7.500"/>'),
    menu: line('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    close: line('<path d="m6 6 12 12M18 6 6 18"/>'),
    up: line('<path d="M12 19V5M6 11l6-6 6 6"/>')
  };

  function digits(v) { return String(v || "").replace(/\D/g, ""); }
  function link(type, msg) {
    if (type === "whatsapp") {
      var n = digits(cfg.whatsappNumber);
      return n ? "https://wa.me/" + n + "?text=" + encodeURIComponent(msg || defaultMsg) : "";
    }
    if (type === "messenger") return cfg.facebookPage ? "https://m.me/" + encodeURIComponent(cfg.facebookPage) : "";
    if (type === "instagram") return cfg.instagramUser ? "https://ig.me/m/" + encodeURIComponent(cfg.instagramUser) : "";
    return "";
  }
  var labels = { whatsapp: "WhatsApp", messenger: "Messenger", instagram: "Instagram" };
  var note = '<p class="eligibility-note">Individual independent houses only. No apartments, commercial, medical, or hazardous waste.</p><p class="legal-note">By messaging us you agree to our <a href="' + root + 'terms.html">Terms</a> and <a href="' + root + 'privacy.html">Privacy Policy</a></p>';

  function button(type, msg, label) {
    var url = link(type, msg);
    if (!url) return "";
    var text = label || labels[type];
    var attrs = ' href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"';
    if (type === "whatsapp") {
      return '<span class="btn-split"><a class="btn btn-icon btn-whatsapp"' + attrs + ' aria-label="' + esc(text) + '">' + icons[type] + '</a>' +
        '<a class="btn btn-whatsapp"' + attrs + "><span>" + esc(text) + "</span></a></span>";
    }
    return '<a class="btn btn-' + type + '"' + attrs + ">" + icons[type] + "<span>" + esc(text) + "</span></a>";
  }
  function contact(types, msg, label) {
    var html = types.map(function (t) { return button(t, msg, t === "whatsapp" || types.length === 1 ? label : ""); }).join("");
    return html ? '<div class="contact-actions"><div class="btn-row">' + html + "</div>" + note + "</div>" : "";
  }

  CE.esc = esc; CE.icons = icons; CE.link = link; CE.root = root;

  /* Header */
  var pages = [["index", "Home"], ["features", "Features"], ["how-it-works", "How It Works"], ["waste-guide", "Waste Guide"], ["about", "About"], ["faq", "FAQ"], ["contact", "Contact"]];
  var current = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "");
  function navLinks() {
    return pages.map(function (p) {
      return '<li><a href="' + root + p[0] + '.html"' + (p[0] === current ? ' aria-current="page"' : "") + ">" + p[1] + "</a></li>";
    }).join("");
  }
  var brand = '<a class="brand" href="' + root + 'index.html"><img src="' + root + 'assets/logo.png" alt="" width="40" height="40"><span>' + esc(name) + "</span></a>";

  var main = document.querySelector("main");
  if (main && !main.id) main.id = "main";
  var langOptions = '<select id="lang-select" class="lang-select" aria-label="Language">' +
    '<option value="en">English</option><option value="kn">ಕನ್ನಡ</option><option value="hi">हिन्दी</option></select>';
  var header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = '<div class="container header-inner">' + brand +
    '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-menu" aria-label="Open menu">' + icons.menu + "</button>" +
    '<div class="site-menu" id="site-menu"><nav aria-label="Main"><ul>' + navLinks() + "</ul></nav>" + langOptions +
    '<div class="contact-actions"><div class="btn-row">' + button("whatsapp", "", "Book on WhatsApp") +
    '<a class="btn btn-legal" href="' + root + 'terms.html">Terms</a><a class="btn btn-legal" href="' + root + 'privacy.html">Privacy Policy</a></div></div></div></div>';
  document.body.prepend(header);
  if (main) {
    main.tabIndex = -1;
    header.insertAdjacentHTML("beforebegin", '<a class="skip-link" href="#' + esc(main.id) + '">Skip to content</a>');
  }

  var langSelect = header.querySelector("#lang-select");
  if (langSelect && CE.i18n) {
    langSelect.value = CE.i18n.getLang();
    langSelect.addEventListener("change", function () { CE.i18n.setLang(langSelect.value); });
  }

  var toggle = header.querySelector(".menu-toggle");
  function setMenu(open) {
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.innerHTML = open ? icons.close : icons.menu;
  }
  toggle.addEventListener("click", function () { setMenu(!header.classList.contains("menu-open")); });

  /* Service eligibility & prohibited waste notice */
  var noticeHtml = '<aside class="service-notice" role="note" aria-label="Service eligibility and waste restrictions">' +
    "<p><strong>Service Eligibility &amp; Waste Restrictions:</strong> CleanEco currently provides household waste collection exclusively for <strong>individual independent houses</strong>.</p>" +
    "<p>We do <strong>not</strong> serve apartments, flats, hotels, restaurants, commercial establishments, hospitals, clinics, medical facilities or institutional properties.</p>" +
    "<p>We do <strong>not</strong> collect biomedical, medical, pharmaceutical, industrial hazardous, chemical, infectious or other regulated hazardous waste.</p>" +
    "</aside>";
  document.querySelectorAll("[data-service-notice]").forEach(function (el) { el.innerHTML = noticeHtml; });

  /* Icons placed in pages: <span class="card-icon" data-icon="cloud"></span> */
  document.querySelectorAll("[data-icon]").forEach(function (el) { el.innerHTML = icons[el.dataset.icon] || ""; });

  /* Contact buttons placed in pages */
  document.querySelectorAll("[data-contact]").forEach(function (el) {
    var types = el.dataset.contact.split(",").map(function (t) { return t.trim(); });
    el.innerHTML = contact(types, el.dataset.message, el.dataset.label);
  });

  /* Legal pages: fill <span data-legal="legalName">[Legal name]</span> from config.js */
  document.querySelectorAll("[data-legal]").forEach(function (el) {
    var key = el.dataset.legal, v = (cfg.legal || {})[key];
    if (!v) return;
    el.removeAttribute("data-legal");
    if (key === "grievanceEmail") el.innerHTML = '<a href="mailto:' + esc(v) + '">' + esc(v) + "</a>";
    else if (key === "grievancePhone") el.innerHTML = '<a href="tel:' + esc(v.replace(/[^\d+]/g, "")) + '">' + esc(v) + "</a>";
    else el.textContent = v;
  });

  /* Contact page: channel cards, details and map. Anything missing from config.js is hidden */
  document.querySelectorAll("[data-channel]").forEach(function (el) { el.hidden = !link(el.dataset.channel); });
  function telLink() { return '<a href="tel:' + esc(cfg.phone.replace(/[^\d+]/g, "")) + '">' + esc(cfg.phone) + "</a>"; }
  function mailLink() { return '<a href="mailto:' + esc(cfg.email) + '">' + esc(cfg.email) + "</a>"; }
  document.querySelectorAll("[data-details]").forEach(function (el) {
    var list = cfg.serviceAreas || [];
    function item(icon, title, body) { return '<li><span class="card-icon">' + icons[icon] + "</span><div><h3>" + title + "</h3>" + body + "</div></li>"; }
    el.innerHTML = (cfg.phone ? item("phone", "Phone", "<p>" + telLink() + "</p>") : "") +
      (cfg.email ? item("mail", "Email", "<p>" + mailLink() + "</p>") : "") +
      (cfg.hours ? item("clock", "Working hours", "<p>" + esc(cfg.hours) + "</p>") : "") +
      item("pin", "Service areas", list.length ? '<ul class="area-list">' + list.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>" : "<p>Message us to check your area.</p>");
  });
  // Google Maps sets its own cookies, so the iframe is only added after a click.
  document.querySelectorAll("[data-map]").forEach(function (el) {
    if (!cfg.mapQuery) { el.hidden = true; return; }
    var box = el.querySelector("[data-map-box]");
    box.querySelector("button").addEventListener("click", function () {
      var frame = document.createElement("iframe");
      frame.title = "Map of " + cfg.mapQuery;
      frame.loading = "lazy";
      frame.referrerPolicy = "no-referrer-when-downgrade";
      frame.src = "https://www.google.com/maps?q=" + encodeURIComponent(cfg.mapQuery) + "&output=embed";
      box.replaceChildren(frame);
      frame.focus();
    });
  });

  /* Footer */
  var areas = cfg.serviceAreas || [];
  var social = ["whatsapp", "messenger", "instagram"].map(function (t) {
    var url = link(t);
    return url ? '<li><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + labels[t] + '">' + icons[t] + "</a></li>" : "";
  }).join("");
  var details = "";
  if (cfg.phone) details += "<li>" + telLink() + "</li>";
  if (cfg.email) details += "<li>" + mailLink() + "</li>";
  function legalLink(page, text) {
    return '<li><a href="' + root + page + '.html"' + (page === current ? ' aria-current="page"' : "") + ">" + text + "</a></li>";
  }
  var footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = '<div class="container"><div class="footer-road" aria-hidden="true"><span class="footer-truck">' + icons.truck + '</span></div><div class="footer-grid"><div>' + brand +
    (social ? '<ul class="social-list">' + social + "</ul>" + note : "") + "</div>" +
    '<nav aria-label="Footer"><h2>Pages</h2><ul class="footer-links">' + navLinks() + "</ul></nav>" +
    "<div><h2>Service areas</h2>" + (areas.length ? "<ul>" + areas.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>" : "<p>Message us to check your area.</p>") + "</div>" +
    (cfg.hours || details ? "<div>" + (cfg.hours ? "<h2>Hours</h2><p>" + esc(cfg.hours) + "</p>" : "<h2>Contact</h2>") + "<ul>" + details + "</ul></div>" : "") +
    '</div><div class="footer-bottom"><p>&copy; ' + new Date().getFullYear() + " " + esc(name) + '</p><ul>' + legalLink("terms", "Terms") + legalLink("privacy", "Privacy") + '</ul></div></div>';
  document.body.append(footer);

  /* Floating WhatsApp: opens a small panel so the legal note is seen before messaging */
  var float = null, floatBtn, panel;
  function setFloat(open) {
    if (!float) return;
    panel.hidden = !open;
    floatBtn.setAttribute("aria-expanded", String(open));
  }
  if (link("whatsapp")) {
    float = document.createElement("div");
    float.className = "wa-float";
    float.innerHTML = '<div class="wa-panel" id="wa-panel" hidden><p><strong>Chat with us</strong></p>' + contact(["whatsapp"], "", "Open WhatsApp") + "</div>" +
      '<button class="wa-button" type="button" aria-expanded="false" aria-controls="wa-panel" aria-label="WhatsApp chat">' + icons.whatsapp + "</button>";
    document.body.append(float);
    panel = float.querySelector(".wa-panel");
    floatBtn = float.querySelector(".wa-button");
    floatBtn.addEventListener("click", function () { setFloat(panel.hidden); });
    document.addEventListener("click", function (e) { if (!float.contains(e.target)) setFloat(false); });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (header.classList.contains("menu-open")) { setMenu(false); toggle.focus(); }
    if (float && !panel.hidden) { setFloat(false); floatBtn.focus(); }
  });

  /* Back to top */
  var top = document.createElement("button");
  top.type = "button";
  top.className = "back-to-top";
  top.setAttribute("aria-label", "Back to top");
  top.innerHTML = icons.up;
  top.hidden = true;
  top.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
  document.body.append(top);
  function onScroll() {
    top.hidden = window.scrollY < 500;
    header.classList.toggle("is-scrolled", window.scrollY > 4);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
