/* =========================================================
   Nexvora Facility Management Services – site script
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Settings ---------- */
  const CONTACT = {
    phone: "+91 91000 61117",
    whatsapp: "919100061117",
    email: "avp@nexvorafacility.com",
  };
  // Every form on the site is delivered to this inbox through FormSubmit (https://formsubmit.co).
  // The very first submission sends a one-time activation email to the inbox: click "Activate" in it.
  const FORM_ENDPOINT = "https://formsubmit.co/ajax/" + CONTACT.email;

  /* ---------- Service catalogue (edit here to add/change services) ---------- */
  const CAT_LABEL = {
    housekeeping: "Housekeeping",
    deepclean: "Deep Cleaning",
    security: "Security",
    technical: "Technical AMC",
    pest: "Pest Control",
    staffing: "Staffing",
  };
  const PLANS_HOME = ["One-time", "Monthly", "Quarterly"];
  const PLANS_BIZ = ["One-time", "Monthly", "Annual AMC"];

  const SERVICES = [
    {
      id: "home-deep-clean", cat: "deepclean", aud: ["home"], popular: true,
      title: "Full Home Deep Cleaning",
      img: "images/home-deep-clean.jpg",
      desc: "Top-to-bottom cleaning of every room for 1BHK to villas, ideal before moving in or festivals.",
      feats: ["Floors scrubbed, tiles & grout cleaned", "Kitchen degreasing & bathroom descaling", "Fans, windows, grills & cabinets wiped"],
      price: "Quote by home size",
    },
    {
      id: "sofa-carpet", cat: "deepclean", aud: ["home", "business"], popular: true,
      title: "Sofa, Carpet & Mattress Shampooing",
      img: "images/sofa-shampoo.jpg",
      desc: "Hot-water extraction and steam sanitization that lifts stains, dust mites and odours.",
      feats: ["Kärcher steam extraction", "Quick-dry, fabric-safe chemicals", "Office chairs & workstations too"],
      price: "Per seat / per sq. ft.",
    },
    {
      id: "kitchen-bath", cat: "deepclean", aud: ["home"],
      title: "Kitchen & Bathroom Deep Clean",
      img: "images/kitchen-clean.jpg",
      desc: "Grease, hard-water stains and germs removed from your most-used spaces.",
      feats: ["Chimney & hob degreasing", "Tile, tap & fitting descaling", "Disinfection with Diversey chemicals"],
      price: "Quote on call",
    },
    {
      id: "home-pest", cat: "pest", aud: ["home"], popular: true,
      title: "Home Pest Control",
      img: "images/pest-home.jpg",
      desc: "Odourless herbal gel treatment for cockroaches, ants and bed bugs. Safe for kids and pets.",
      feats: ["No foul smell, no need to vacate", "CIB & RC approved eco-chemicals", "Free follow-up visit"],
      price: "Quote by home size",
    },
    {
      id: "termite", cat: "pest", aud: ["home", "business"],
      title: "Anti-Termite Treatment",
      img: "images/post-construction.jpg",
      desc: "Pre- and post-construction termite protection with drill-fill-seal chemical barriers.",
      feats: ["Anti-termite piping installation", "Wood & furniture protection", "Long-term warranty options"],
      price: "Per sq. ft.",
    },
    {
      id: "marble", cat: "deepclean", aud: ["home", "business"],
      title: "Marble & Floor Polishing",
      img: "images/marble-polish.jpg",
      desc: "Italian marble crystallization, granite levelling and epoxy re-grouting for a mirror finish.",
      feats: ["Diamond-pad grinding", "Crystallization & sealing", "Granite, marble, mosaic & tiles"],
      price: "Per sq. ft.",
    },
    {
      id: "ac-service", cat: "technical", aud: ["home", "business"],
      title: "AC Service & Repair",
      img: "images/ac-service.jpg",
      desc: "Split and window AC servicing, gas top-up and repairs by trained technicians.",
      feats: ["Jet-pump coil cleaning", "Gas leak check & refill", "Installation & uninstallation"],
      price: "Per unit",
    },
    {
      id: "electrical", cat: "technical", aud: ["home", "business"],
      title: "Electrical & Plumbing Repairs",
      img: "images/electrical.jpg",
      desc: "Wiring faults, DB panels, lights, pumps and leaks fixed by certified tradesmen.",
      feats: ["MCB / DB panel work", "Booster pump & pressure testing", "Leak detection & fixing"],
      price: "Visit + material",
    },
    {
      id: "corporate-housekeeping", cat: "housekeeping", aud: ["business"], popular: true,
      title: "Corporate & Commercial Housekeeping",
      img: "images/housekeeping.webp",
      desc: "Mechanized daily cleaning, washroom hygiene, waste segregation and pantry management.",
      feats: ["General & deep cleaning", "Waste segregation & disposal", "Restroom & pantry maintenance"],
      price: "Monthly contract",
    },
    {
      id: "office-deep-clean", cat: "deepclean", aud: ["business"],
      title: "Office & Post-Construction Cleaning",
      img: "images/office-floor.jpg",
      desc: "Restoration deep cleaning for handovers, events and annual refresh of offices and showrooms.",
      feats: ["Post-construction chemical wash", "Glass & ACP facade cleaning", "Taski single-disc scrubbing"],
      price: "Per sq. ft.",
    },
    {
      id: "security", cat: "security", aud: ["business", "home"], popular: true,
      title: "Security & Manned Guarding",
      img: "images/security.jpg",
      desc: "PSARA-compliant, police-verified guards for offices, sites, events and gated communities.",
      feats: ["Male & lady security officers", "Visitor & vehicle management", "GPS-tracked patrol monitoring"],
      price: "Per guard / month",
    },
    {
      id: "technical-amc", cat: "technical", aud: ["business"],
      title: "Electro-Mechanical & Technical AMC",
      img: "images/technical-amc.jpg",
      desc: "Engineers to run HVAC chillers, DG sets, HT/LT panels and STP/WTP water plants.",
      feats: ["24/7 DG operations & fuel logging", "HVAC & AHU servicing", "STP / WTP operation"],
      price: "Annual contract",
    },
    {
      id: "commercial-pest", cat: "pest", aud: ["business"],
      title: "Commercial Pest & Rodent Management",
      img: "images/pest-commercial.jpg",
      desc: "Integrated pest management safe for food areas, server rooms and medical zones.",
      feats: ["Rodent bait stations & glue boards", "Mosquito fogging", "Fly-catcher UV machines"],
      price: "Monthly / AMC",
    },
    {
      id: "community", cat: "housekeeping", aud: ["business", "home"],
      title: "Gated Community & Apartment Maintenance",
      img: "images/hero-hyderabad.jpg",
      desc: "One team for your society: common-area cleaning, gate security, STP, pool and garden upkeep.",
      feats: ["Clubhouse & common-area cleaning", "Swimming pool & STP operation", "Landscape & garden upkeep"],
      price: "Monthly contract",
    },
    {
      id: "staffing", cat: "staffing", aud: ["business"],
      title: "Corporate Staffing & Manpower",
      img: "images/staffing.jpg",
      desc: "Vetted office boys, front desk executives, pantry stewards and warehouse associates.",
      feats: ["4-step background verification", "PF, ESI & payroll handled", "15% reserve crew for absences"],
      price: "Per person / month",
    },
  ];

  /* ---------- Helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (id) => `<svg class="ic"><use href="#${id}"/></svg>`;

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-show"), 2800);
  }

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Header: scroll state, mobile menu, active link ---------- */
  const header = $("#header");
  const nav = $("#nav");
  const burger = $("#burger");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
  });
  $$(".nav__link").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }));

  const sectionIds = ["home", "services", "corporate", "about", "contact"];
  const links = Object.fromEntries(sectionIds.map((id) => [id, $(`.nav__link[href="#${id}"]`)]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        $$(".nav__link").forEach((l) => l.classList.remove("is-active"));
        links[e.target.id] && links[e.target.id].classList.add("is-active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sectionIds.forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });

  /* ---------- Hero slider ---------- */
  const slides = $$(".hero__slide");
  const dots = $$("#heroDots button");
  let cur = 0, timer;
  function go(i) {
    slides[cur].classList.remove("is-active"); dots[cur].classList.remove("is-active");
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add("is-active"); dots[cur].classList.add("is-active");
  }
  const play = () => { clearInterval(timer); timer = setInterval(() => go(cur + 1), 6000); };
  dots.forEach((d, i) => d.addEventListener("click", () => { go(i); play(); }));
  play();

  /* ---------- Counters ---------- */
  const counterObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, end = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, suf = el.dataset.suffix || "";
      const t0 = performance.now(), dur = 1600;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - p, 3));
        el.textContent = v.toFixed(dec) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: .5 });
  $$("[data-count]").forEach((el) => counterObs.observe(el));

  /* ---------- Reveal on scroll ---------- */
  const revealObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); obs.unobserve(e.target); } });
  }, { threshold: .12 });
  $$(".section__head, .cat, .sector, .step, .feature, .why__media, .about__media, .faq details, .contact__info, .careers__media, .promo, .corp-cta, .mv__card")
    .forEach((el) => { el.classList.add("reveal"); revealObs.observe(el); });

  /* ---------- Catalogue ---------- */
  const state = { aud: "all", cat: "all", q: "" };
  const selectedPlan = {};
  const grid = $("#products");

  function audLabel(s) {
    if (s.aud.length > 1) return "Homes & Business";
    return s.aud[0] === "home" ? "For Homes" : "For Business";
  }

  function render() {
    const q = state.q.trim().toLowerCase();
    const list = SERVICES.filter((s) =>
      (state.aud === "all" || s.aud.includes(state.aud)) &&
      (state.cat === "all" || s.cat === state.cat) &&
      (!q || (s.title + " " + s.desc + " " + s.feats.join(" ") + " " + CAT_LABEL[s.cat]).toLowerCase().includes(q))
    );
    $("#resultCount").textContent = `Showing ${list.length} service${list.length === 1 ? "" : "s"}`;
    $("#emptyState").hidden = list.length > 0;
    grid.innerHTML = list.map((s, i) => {
      const plans = s.aud.includes("business") && !s.aud.includes("home") ? PLANS_BIZ : PLANS_HOME;
      const plan = selectedPlan[s.id] || plans[0];
      const inCart = cart.some((c) => c.id === s.id);
      return `
      <article class="product" style="animation-delay:${Math.min(i, 8) * 40}ms" data-id="${s.id}">
        <div class="product__media">
          <div class="fallback">${icon("i-sparkle")}</div>
          <img src="${s.img}" alt="${esc(s.title)}" loading="lazy" onerror="this.remove()" />
          <div class="product__badges">
            <span class="badge badge--aud">${audLabel(s)}</span>
            ${s.popular ? '<span class="badge badge--hot">★ Popular</span>' : ""}
          </div>
        </div>
        <div class="product__body">
          <span class="product__cat">${CAT_LABEL[s.cat]}</span>
          <h3 class="product__title">${esc(s.title)}</h3>
          <p class="product__desc">${esc(s.desc)}</p>
          <ul class="product__feats">${s.feats.map((f) => `<li>${icon("i-check")}<span>${esc(f)}</span></li>`).join("")}</ul>
          <div class="product__foot">
            <div class="plan" role="group" aria-label="Frequency">
              ${plans.map((p) => `<button type="button" data-plan="${p}" class="${p === plan ? "is-active" : ""}">${p}</button>`).join("")}
            </div>
            <div class="product__row">
              <div class="price"><small>Pricing</small><strong>${esc(s.price)}</strong></div>
              <button type="button" class="btn btn--gold add-btn ${inCart ? "is-added" : ""}" data-add="${s.id}">
                ${inCart ? icon("i-check") + " Added" : icon("i-plus") + " Add to Booking"}
              </button>
            </div>
          </div>
        </div>
      </article>`;
    }).join("");
  }

  grid.addEventListener("click", (e) => {
    const planBtn = e.target.closest("[data-plan]");
    if (planBtn) {
      const card = planBtn.closest(".product");
      selectedPlan[card.dataset.id] = planBtn.dataset.plan;
      $$("[data-plan]", card).forEach((b) => b.classList.toggle("is-active", b === planBtn));
      const item = cart.find((c) => c.id === card.dataset.id);
      if (item) { item.plan = planBtn.dataset.plan; saveCart(); }
    }
  });

  function setAud(aud) {
    state.aud = aud;
    $$("#audienceTabs button").forEach((b) => b.classList.toggle("is-active", b.dataset.aud === aud));
  }
  function setCat(cat) {
    state.cat = cat;
    $$("#catChips .chip").forEach((b) => b.classList.toggle("is-active", b.dataset.cat === cat));
  }
  $("#audienceTabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { setAud(b.dataset.aud); render(); } });
  $("#catChips").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) { setCat(b.dataset.cat); render(); } });
  $("#catalogSearch").addEventListener("input", (e) => { state.q = e.target.value; render(); });

  function goToCatalog() { document.getElementById("services").scrollIntoView({ behavior: "smooth" }); }

  $$(".cat").forEach((b) => b.addEventListener("click", () => {
    setCat(b.dataset.cat); setAud("all"); state.q = ""; $("#catalogSearch").value = ""; render(); goToCatalog();
  }));
  $$("[data-cat-link]").forEach((a) => a.addEventListener("click", () => {
    setCat(a.dataset.catLink); setAud("all"); render();
  }));

  $("#heroSearch").addEventListener("submit", (e) => {
    e.preventDefault();
    state.q = $("#heroSearchInput").value;
    $("#catalogSearch").value = state.q;
    setAud($("#heroSearchFor").value); setCat("all"); render(); goToCatalog();
  });
  $$(".hero__tags button").forEach((b) => b.addEventListener("click", () => {
    state.q = b.dataset.q; $("#catalogSearch").value = state.q; $("#heroSearchInput").value = state.q;
    setAud("all"); setCat("all"); render(); goToCatalog();
  }));

  /* ---------- Cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem("nexvora_cart") || "[]").filter((c) => SERVICES.some((s) => s.id === c.id)); } catch (_) { cart = []; }
  function saveCart() {
    try { localStorage.setItem("nexvora_cart", JSON.stringify(cart)); } catch (_) {}
    renderCart();
  }

  function addToCart(id) {
    const s = SERVICES.find((x) => x.id === id);
    if (!s) return;
    const plans = s.aud.includes("business") && !s.aud.includes("home") ? PLANS_BIZ : PLANS_HOME;
    const existing = cart.find((c) => c.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id, qty: 1, plan: selectedPlan[id] || plans[0] });
    saveCart(); render();
    const btn = $("#cartOpen"); btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
    toast(`✓ ${s.title} added to your booking`);
  }

  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) addToCart(add.dataset.add);
  });

  function renderCart() {
    const count = cart.reduce((n, c) => n + c.qty, 0);
    $("#cartCount").textContent = count;
    $("#cartTotal").textContent = count;
    const empty = cart.length === 0;
    $("#cartEmpty").hidden = !empty;
    $("#checkoutForm").hidden = empty;
    $("#drawerFoot").hidden = empty;
    $("#cartItems").innerHTML = cart.map((c) => {
      const s = SERVICES.find((x) => x.id === c.id);
      return `
      <div class="cart-item" data-id="${c.id}">
        <img class="cart-item__img" src="${s.img}" alt="" />
        <div>
          <h5>${esc(s.title)}</h5>
          <small>${esc(c.plan)} · ${esc(s.price)}</small>
          <div class="qty">
            <button type="button" data-q="-1" aria-label="Decrease">${icon("i-minus")}</button>
            <span>${c.qty}</span>
            <button type="button" data-q="1" aria-label="Increase">${icon("i-plus")}</button>
          </div>
        </div>
        <button type="button" class="icon-btn remove" aria-label="Remove">${icon("i-trash")}</button>
      </div>`;
    }).join("");
  }

  $("#cartItems").addEventListener("click", (e) => {
    const row = e.target.closest(".cart-item"); if (!row) return;
    const item = cart.find((c) => c.id === row.dataset.id);
    const q = e.target.closest("[data-q]");
    if (q) { item.qty += +q.dataset.q; if (item.qty < 1) cart = cart.filter((c) => c !== item); }
    if (e.target.closest(".remove")) cart = cart.filter((c) => c !== item);
    saveCart(); render();
  });

  const drawer = $("#drawer"), overlay = $("#overlay");
  function openDrawer() { drawer.classList.add("is-open"); drawer.setAttribute("aria-hidden", "false"); overlay.hidden = false; document.body.style.overflow = "hidden"; }
  function closeDrawer() { drawer.classList.remove("is-open"); drawer.setAttribute("aria-hidden", "true"); overlay.hidden = true; document.body.style.overflow = ""; }
  $("#cartOpen").addEventListener("click", openDrawer);
  $("#cartClose").addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);
  $("#cartBrowse").addEventListener("click", closeDrawer);

  function bookingSummary() {
    return cart.map((c, i) => {
      const s = SERVICES.find((x) => x.id === c.id);
      return `${i + 1}. ${s.title} (${c.plan}) x${c.qty}`;
    }).join("\n");
  }

  /* ---------- Modal ---------- */
  function openModal(id) { const m = document.getElementById(id); if (!m) return; m.hidden = false; document.body.style.overflow = "hidden"; const f = m.querySelector("input"); f && setTimeout(() => f.focus(), 50); }
  function closeModal(m) { m.hidden = true; document.body.style.overflow = ""; }
  $$("[data-open]").forEach((b) => b.addEventListener("click", () => openModal(b.dataset.open)));
  $$(".modal").forEach((m) => {
    m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close]")) closeModal(m); });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    $$(".modal").forEach((m) => { if (!m.hidden) closeModal(m); });
    if (drawer.classList.contains("is-open")) closeDrawer();
  });

  /* ---------- Forms ---------- */
  function validate(form) {
    let ok = true;
    $$("[required]", form).forEach((el) => {
      let bad = !el.value.trim();
      if (!bad && el.type === "email") bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim());
      if (!bad && el.type === "tel") bad = el.value.replace(/\D/g, "").length < 10;
      el.classList.toggle("is-invalid", bad);
      if (bad && ok) { el.focus(); ok = false; }
    });
    if (!ok) toast("Please fill in the highlighted fields");
    return ok;
  }
  document.addEventListener("input", (e) => { if (e.target.classList && e.target.classList.contains("is-invalid")) e.target.classList.remove("is-invalid"); });

  function formData(form) {
    const data = {};
    new FormData(form).forEach((v, k) => {
      if (!String(v).trim()) return;
      data[k] = data[k] ? data[k] + ", " + v : String(v);
    });
    return data;
  }

  function whatsappLink(title, data) {
    const lines = [`*${title}* – Nexvora website`].concat(Object.entries(data).map(([k, v]) => `${k}: ${v}`));
    return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  async function deliver(title, data) {
    const payload = Object.assign({}, data, {
      _subject: `New ${title} – nexvorafacility.com`,
      _template: "table",
      _captcha: "false",
      "Submitted from": location.href,
    });
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || String(json.success) !== "true") throw new Error(json.message || "Form service unavailable");
  }

  function showSuccess(form, title, data) {
    const box = document.createElement("div");
    box.className = "form-success";
    box.innerHTML = `
      <span class="form-success__ic">${icon("i-check")}</span>
      <h4>Thank you${data.Name ? ", " + esc(data.Name.split(" ")[0]) : ""}!</h4>
      <p>Your ${esc(title.toLowerCase())} has reached our operations desk. We will contact you shortly on ${esc(data.Phone || "your phone")}.</p>
      <a class="btn btn--wa" href="${whatsappLink(title, data)}" target="_blank" rel="noopener">${icon("i-wa")} Also send on WhatsApp</a>`;
    form.hidden = true;
    form.insertAdjacentElement("afterend", box);
  }

  function showFallback(form, title, data) {
    const box = document.createElement("div");
    box.className = "form-success";
    box.innerHTML = `
      <span class="form-success__ic">${icon("i-wa")}</span>
      <h4>Almost there!</h4>
      <p>We couldn’t send the form automatically. Tap below to send the same details on WhatsApp, or call ${CONTACT.phone}.</p>
      <a class="btn btn--wa" href="${whatsappLink(title, data)}" target="_blank" rel="noopener">${icon("i-wa")} Send on WhatsApp</a>
      <a class="btn btn--outline" href="tel:+${CONTACT.whatsapp}">${icon("i-phone")} Call ${CONTACT.phone}</a>`;
    form.hidden = true;
    form.insertAdjacentElement("afterend", box);
  }

  async function submitForm(form, title, data, btn) {
    const label = btn.innerHTML;
    btn.disabled = true; btn.textContent = "Sending…";
    try {
      await deliver(title, data);
      showSuccess(form, title, data);
      return true;
    } catch (err) {
      showFallback(form, title, data);
      return false;
    } finally {
      btn.disabled = false; btn.innerHTML = label;
    }
  }

  $$(".js-form").forEach((form) => {
    // honeypot against spam bots
    const hp = document.createElement("input");
    hp.type = "text"; hp.name = "_honey"; hp.tabIndex = -1; hp.autocomplete = "off";
    hp.style.cssText = "position:absolute;left:-9999px;opacity:0;height:0;width:0";
    form.appendChild(hp);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (hp.value) return;
      if (!validate(form)) return;
      const data = formData(form);
      delete data._honey;
      submitForm(form, form.dataset.form || "Enquiry", data, form.querySelector('[type="submit"]'));
    });
  });

  // Checkout (booking cart)
  const checkoutForm = $("#checkoutForm");
  function checkoutData() {
    const d = formData(checkoutForm);
    const out = {
      Name: d.name, Phone: d.phone, Address: d.address,
      "Preferred date": d.date, "Preferred time": d.time, Notes: d.notes,
      Services: bookingSummary(),
    };
    Object.keys(out).forEach((k) => out[k] || delete out[k]);
    return out;
  }
  $("#checkoutSubmit").addEventListener("click", async () => {
    if (!validate(checkoutForm)) return;
    const data = checkoutData();
    const ok = await submitForm(checkoutForm, "Service booking", data, $("#checkoutSubmit"));
    $("#drawerFoot").hidden = true;
    if (ok) { cart = []; try { localStorage.setItem("nexvora_cart", "[]"); } catch (_) {} $("#cartCount").textContent = "0"; $("#cartItems").innerHTML = ""; render(); }
  });
  $("#checkoutWa").addEventListener("click", () => {
    if (!validate(checkoutForm)) return;
    window.open(whatsappLink("Service booking", checkoutData()), "_blank", "noopener");
  });
  // Re-open the drawer fresh after a finished booking
  $("#cartOpen").addEventListener("click", () => {
    const done = $(".drawer .form-success");
    if (done && cart.length === 0) { done.remove(); checkoutForm.reset(); renderCart(); }
  });

  // Prefill the enquiry form when a corporate CTA points to it
  $$('[data-prefill="business"]').forEach((a) => a.addEventListener("click", () => {
    const sel = $('#enquiryForm select[name="Customer type"]'); if (sel) sel.value = "Business / Corporate";
  }));

  /* ---------- Init ---------- */
  render();
  renderCart();
})();
