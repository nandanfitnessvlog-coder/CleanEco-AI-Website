/* Page behaviour. Hooks used in the HTML:
   data-render="features|steps|waste|faqs|groups|comparison|timeline|stages"  fills the element from data.js
     optional data-limit="3"; for waste, data-bin="green" or data-featured
   data-role="customers"  picks one timeline;  data-mock="bot"  draws a mockup from CleanEco.mocks
   data-group="Booking"  picks one FAQ group;  data-faq-search  wraps the FAQ search input and groups
   data-waste-filter  wraps the search input, filter chips and waste cards
   data-tabs       wraps role="tablist" > role="tab" buttons whose aria-controls name the panels
   data-count="11" counts up when seen (real numbers only)
   class="reveal"  fades in on scroll (blocks without it are added automatically)
   form[data-contact-form]  fields: name, phone, email, message, consent; [data-form-status];
     submit buttons with value="whatsapp" or value="email" */
(function () {
  "use strict";
  var CE = window.CleanEco || {};
  var cfg = CE.config || {}, esc = CE.esc, icons = CE.icons;
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canObserve = "IntersectionObserver" in window;
  function all(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }

  /* Render from data.js */
  var uid = 0;
  function mockup(m) {
    var body;
    if (m.type === "chat") {
      body = '<div class="chat"><div class="chat-head"><img src="' + CE.root + 'assets/logo.png" alt="" width="32" height="32"><span>' + esc(cfg.businessName) + '</span></div><div class="chat-body">' +
        m.lines.map(function (x) { return '<p class="msg' + (x[0] === "out" ? " msg-out" : "") + '">' + esc(x[1]) + "</p>"; }).join("") + "</div></div>";
    } else if (m.type === "map") {
      body = '<div class="mock mock-map"><p class="mock-title">' + esc(m.heading) + '</p><svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice"><rect width="240" height="300" fill="#e8f3ea"/>' +
        '<path d="M-10 70H250M-10 160H250M-10 245H250M60-10V310M165-10V310" stroke="#fff" stroke-width="14"/>' +
        '<path d="M60 245V160H165V70" fill="none" stroke="#15803d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 10"/>' +
        '<circle cx="60" cy="245" r="12" fill="#0f172a"/><circle cx="60" cy="245" r="4.500" fill="#fff"/>' +
        '<path d="M165 72s16-14 16-27a16 16 0 0 0-32 0c0 13 16 27 16 27Z" fill="#f59e0b"/><circle cx="165" cy="45" r="5.500" fill="#fff"/></svg></div>';
    } else {
      body = '<div class="mock"><p class="mock-title">' + esc(m.heading) + "</p>" + m.rows.map(function (r) {
        return '<p class="mock-row' + (r[2] === "done" ? " mock-done" : "") + '"><span>' + esc(r[0]) + "</span>" + (r[1] ? '<span class="badge badge-' + esc(r[2]) + '">' + esc(r[1]) + "</span>" : "") + "</p>";
      }).join("") + (m.action ? '<p class="mock-button">' + esc(m.action) + "</p>" : "") + "</div>";
    }
    var frame = m.device === "phone" ? "phone phone-short" : m.device === "tall" ? "phone" : m.device === "laptop" ? "laptop" : "panel-mock";
    return '<figure class="device"><div class="' + frame + '"' + (m.label ? ' role="img" aria-label="' + esc(m.label) + '"' : ' aria-hidden="true"') + '><div class="screen">' + body + "</div></div><figcaption>" + esc(m.caption) + "</figcaption></figure>";
  }
  var templates = {
    groups: function (g) {
      return '<section class="feature-group" id="' + esc(g.id) + '" aria-labelledby="' + esc(g.id) + '-title"><div class="container split"><div class="feature-copy reveal"><span class="card-icon">' + (icons[g.icon] || icons.check) + '</span><h2 id="' + esc(g.id) + '-title">' + esc(g.title) + '</h2><p class="lead">' + esc(g.text) + "</p></div>" + mockup(g.mock) + "</div></section>";
    },
    timeline: function (s) {
      return "<li><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></li>";
    },
    stages: function (s) {
      return '<li><span class="card-icon">' + (icons[s.icon] || icons.check) + "</span><div><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div></li>";
    },
    comparison: function (c) {
      return '<tr><th scope="row">' + esc(c.topic) + "</th><td>" + esc(c.before) + '</td><td class="compare-new">' + icons.check + "<span>" + esc(c.after) + "</span></td></tr>";
    },
    features: function (f) {
      return '<article class="card reveal"><span class="card-icon">' + (icons[f.icon] || icons.check) + "</span><h3>" + esc(f.title) + "</h3><p>" + esc(f.text) + "</p></article>";
    },
    steps: function (s, i) {
      return '<article class="card reveal"><span class="step-number" aria-hidden="true">' + (i + 1) + "</span><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></article>";
    },
    waste: function (w) {
      return '<article class="card reveal waste-card" data-approval="' + !!w.approval + '" data-search="' + esc([w.name, w.binColor, w.examples.join(" "), w.keywords].join(" ").toLowerCase()) + '"><div class="badge-row"><span class="badge badge-' + esc(w.bin) + '"><span class="bin-dot bin-' + esc(w.bin) + '"></span>' + esc(w.binColor) + (w.bin === "none" ? "" : " bin") + "</span>" + (w.approval ? '<span class="badge badge-approval">Needs approval</span>' : "") + "</div><h3>" + esc(w.name) + "</h3><p>" + esc(w.examples.join(", ")) + '</p><p class="card-meta"><strong>Eligibility:</strong> ' + esc(w.eligibility) + "</p></article>";
    },
    faqs: function (f) {
      var id = "faq-" + (++uid);
      return '<div class="accordion-item"><h3><button class="accordion-trigger" type="button" id="' + id + '-button" aria-expanded="false" aria-controls="' + id + '">' + esc(f.q) + '</button></h3><div class="accordion-panel" id="' + id + '" role="region" aria-labelledby="' + id + '-button" hidden><p>' + esc(f.a) + (f.link ? ' <a href="' + CE.root + esc(f.link[0]) + '">' + esc(f.link[1]) + "</a>" : "") + "</p></div></div>";
    }
  };
  var sources = { features: CE.features, steps: CE.steps, waste: CE.wasteTypes, faqs: CE.faqs, groups: CE.featureGroups, comparison: CE.comparison, timeline: CE.timelines, stages: CE.stages };
  all("[data-render]").forEach(function (el) {
    var key = el.dataset.render, items = sources[key];
    if (!items || !templates[key]) return;
    if (el.dataset.bin) items = items.filter(function (w) { return w.bin === el.dataset.bin; });
    if (el.dataset.role) items = items.filter(function (s) { return s.role === el.dataset.role; });
    if (el.dataset.group) items = items.filter(function (f) { return f.group === el.dataset.group; });
    if ("featured" in el.dataset) items = items.filter(function (x) { return x.featured; });
    if (el.dataset.limit) items = items.slice(0, Number(el.dataset.limit));
    if (key === "faqs") el.classList.add("accordion");
    el.innerHTML = items.map(templates[key]).join("");
  });

  all("[data-mock]").forEach(function (el) {
    var m = (CE.mocks || {})[el.dataset.mock];
    if (m) el.innerHTML = mockup(m);
  });

  if (CE.i18n) CE.i18n.apply();

  /* Waste guide: search box and filter chips */
  all("[data-waste-filter]").forEach(function (box) {
    var input = box.querySelector('input[type="search"]'), chips = all("button[data-filter]", box);
    var cards = all(".waste-card", box), count = box.querySelector("[data-filter-count]"), empty = box.querySelector("[data-filter-empty]");
    var filter = "all";
    function update() {
      var words = input.value.toLowerCase().split(/\s+/).filter(Boolean), shown = 0;
      cards.forEach(function (card) {
        var approval = card.dataset.approval === "true";
        var ok = (filter === "all" || (filter === "approval") === approval) &&
          words.every(function (w) { return card.dataset.search.indexOf(w) > -1; });
        card.hidden = !ok;
        if (ok) shown++;
      });
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.dataset.filter === filter)); });
      count.textContent = "Showing " + shown + " of " + cards.length + " waste types";
      empty.hidden = shown > 0;
    }
    input.addEventListener("input", update);
    chips.forEach(function (c) { c.addEventListener("click", function () { filter = c.dataset.filter; update(); }); });
    update();
  });

  /* FAQ page: search box filters questions and hides empty groups */
  all("[data-faq-search]").forEach(function (box) {
    var input = box.querySelector('input[type="search"]'), items = all(".accordion-item", box), groups = all(".faq-group", box);
    var count = box.querySelector("[data-filter-count]"), empty = box.querySelector("[data-filter-empty]");
    function update() {
      var words = input.value.toLowerCase().split(/\s+/).filter(Boolean), shown = 0;
      items.forEach(function (item) {
        var text = item.textContent.toLowerCase();
        item.hidden = !words.every(function (w) { return text.indexOf(w) > -1; });
        if (!item.hidden) shown++;
      });
      groups.forEach(function (g) { g.hidden = !g.querySelector(".accordion-item:not([hidden])"); });
      count.textContent = words.length ? "Showing " + shown + " of " + items.length + " questions" : items.length + " questions";
      empty.hidden = shown > 0;
    }
    input.addEventListener("input", update);
    update();
  });

  /* Accordion */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".accordion-trigger");
    if (!btn) return;
    var open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    document.getElementById(btn.getAttribute("aria-controls")).hidden = !open;
  });

  /* Tabs: click, arrow keys, Home, End */
  all("[data-tabs]").forEach(function (box) {
    var tabs = all('[role="tab"]', box);
    if (!tabs.length) return;
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab, panel = document.getElementById(t.getAttribute("aria-controls"));
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab); });
      tab.addEventListener("keydown", function (e) {
        var n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault();
        select(tabs[(n + tabs.length) % tabs.length], true);
      });
    });
    select(tabs.filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0] || tabs[0]);
  });

  /* Run fn once when each element scrolls into view */
  function onSeen(els, fn) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { io.unobserve(en.target); fn(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* Run enter each time an element scrolls into view, and leave once it is well off screen, so motion replays both ways */
  function onScroll(els, enter, leave) {
    var gap = 160; // more than any entrance offset, so an element's own movement cannot retrigger it
    var inside = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) enter(en.target); });
    }, { rootMargin: "0px 0px -8% 0px" });
    var outside = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var r = en.boundingClientRect, above = r.bottom <= -gap;
        if (en.isIntersecting || !(above || r.top >= window.innerHeight + gap || !en.target.getClientRects().length)) return;
        en.target.classList.toggle("from-above", above);
        leave(en.target);
      });
    }, { rootMargin: gap + "px 0px" });
    els.forEach(function (el) { inside.observe(el); outside.observe(el); });
  }
  function replay(sel, name) {
    onScroll(all(sel), function (el) { el.classList.add(name); }, function (el) { el.classList.remove(name); });
  }

  if (!reduced && canObserve) {
    // Blocks without their own .reveal parts fade in too. Heroes have their own entrance.
    all("main > section:not(.hero, .page-hero, .not-found) > .container > *, .feature-group > .container > *, .legal-toc, .legal-body > section").forEach(function (el) {
      if (!el.querySelector(".reveal")) el.classList.add("reveal");
    });
    // Neighbours follow each other in; titles arrive word by word; chats play message by message.
    all(".reveal").forEach(function (el) {
      var group = Array.prototype.filter.call(el.parentElement.children, function (x) { return x.classList.contains("reveal"); });
      el.style.setProperty("--delay", (group.indexOf(el) % 4) * 0.11 + "s");
    });
    var splitWords = function (sel, name) {
      all(sel).forEach(function (h) {
        h.innerHTML = h.textContent.trim().split(/\s+/).map(function (w, i) { return '<span class="' + name + '" style="--i:' + i + '">' + esc(w) + "</span>"; }).join(" ");
      });
    };
    splitWords(".hero h1, .page-hero h1, .not-found h1", "word");
    splitWords(".reveal h2, h2.reveal", "heading-word");
    all(".chips, .chat-body, .mock").forEach(function (box) {
      Array.prototype.forEach.call(box.children, function (el, i) { el.style.setProperty("--i", i); });
    });
    document.documentElement.classList.add("reveal-ready");
    // Steps that come into view together start one after another
    var batch = 0;
    onScroll(all(".timeline li"), function (el) {
      if (el.classList.contains("is-seen")) return;
      if (!batch) setTimeout(function () { batch = 0; }, 60);
      el.style.setProperty("--delay", batch++ * 0.28 + "s");
      el.classList.add("is-seen");
    }, function (el) { el.classList.remove("is-seen"); });
    replay(".site-footer", "is-visible");
    replay(".screen", "is-playing");
    // Page titles and the hero phone play on load, then again when you scroll back up to them
    onScroll(all(":is(.hero, .page-hero, .not-found) .stack > *, .hero .device"),
      function (el) { el.classList.remove("is-away"); }, function (el) { el.classList.add("is-away"); });

    var header = document.querySelector(".site-header"), waiting = false;
    var progress = function () {
      waiting = false;
      var room = document.documentElement.scrollHeight - window.innerHeight;
      header.style.setProperty("--progress", room > 0 ? Math.min(window.scrollY / room, 1).toFixed(4) : 0);
    };
    window.addEventListener("scroll", function () {
      if (!waiting) { waiting = true; requestAnimationFrame(progress); }
    }, { passive: true });

    replay(".reveal", "is-visible");
  }

  var counters = all("[data-count]");
  function finish(el) { el.textContent = Number(el.dataset.count).toLocaleString(); }
  if (reduced || !canObserve) counters.forEach(finish);
  else onSeen(counters, function (el) {
    var target = Number(el.dataset.count), start = performance.now();
    (function tick(now) {
      var p = Math.min(Math.max((now - start) / 1000, 0), 1);
      if (p === 1) return finish(el);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString();
      requestAnimationFrame(tick);
    })(start);
  });

  /* Contact form: opens WhatsApp or the visitor's email app; nothing is stored or sent by the site */
  all("form[data-contact-form]").forEach(function (form) {
    var status = form.querySelector("[data-form-status]");
    if (status) status.setAttribute("role", "status");
    function say(text) { if (status) status.textContent = CE.i18n ? CE.i18n.t(text) : text; }
    var consent = form.elements.consent;
    var wasteOk = form.elements.noProhibitedWaste;
    var propType = form.elements.propertyType;
    var propWarn = form.querySelector("[data-property-warning]");
    var submitBtn = form.querySelector('button[type="submit"]');
    if (consent) { consent.checked = false; consent.required = true; }
    if (wasteOk) { wasteOk.checked = false; wasteOk.required = true; }
    if (!cfg.email) all('button[value="email"]', form).forEach(function (b) { b.hidden = true; });

    function checkEligibility() {
      if (!propType) return true;
      var val = propType.value;
      var excluded = val && val !== "independent-house";
      if (propWarn) propWarn.hidden = !excluded;
      if (submitBtn) submitBtn.disabled = excluded;
      if (excluded) {
        say("CleanEco currently provides household waste collection exclusively for individual independent houses. We cannot create bookings for apartments, commercial, medical, industrial, or institutional properties. Please contact an authorised municipal or commercial waste management provider.");
      } else if (status && status.textContent.indexOf("exclusively for individual independent houses") > -1) {
        say("");
      }
      return !excluded;
    }
    if (propType) propType.addEventListener("change", checkEligibility);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var trap = form.elements.website;
      if (trap && trap.value.trim()) return;
      if (propType && !propType.value) {
        say("Please select your property type.");
        propType.focus();
        return;
      }
      if (!checkEligibility()) {
        if (propType) propType.focus();
        return;
      }
      if (wasteOk && !wasteOk.checked) {
        say("Please confirm that your waste does not contain any prohibited medical, chemical, or hazardous items.");
        wasteOk.focus();
        return;
      }
      if (!consent || !consent.checked) { say("Please tick the consent box to continue."); if (consent) consent.focus(); return; }
      var lines = [["name", "Name"], ["propertyType", "Property Type"], ["phone", "Phone"], ["email", "Email"], ["message", "Message"]].map(function (f) {
        var field = form.elements[f[0]], v = field && field.value.trim();
        if (f[0] === "propertyType" && v === "independent-house") v = "Individual Independent House";
        return v ? f[1] + ": " + v : "";
      }).filter(Boolean);
      var body = lines.join("\n");
      var useEmail = e.submitter && e.submitter.value === "email";
      var wa = CE.link("whatsapp", body);
      if (cfg.email && (useEmail || !wa)) {
        location.href = "mailto:" + cfg.email + "?subject=" + encodeURIComponent("Website enquiry") + "&body=" + encodeURIComponent(body.replace(/\n/g, "\r\n"));
        say("Your email app should open with the message ready to send.");
      } else if (wa) {
        window.open(wa, "_blank", "noopener,noreferrer");
        say("WhatsApp should open in a new tab with your message. Press send there to finish.");
      } else {
        say("Messaging is not set up yet.");
      }
    });
  });
})();
