/* Nexvora Facility Management Services: menu, enquiry list and forms */
(function () {
  "use strict";

  const CONTACT = {
    phone: "+91 91000 61117",
    whatsapp: "919100061117",
  };
  // Forms are delivered to this inbox through FormSubmit (https://formsubmit.co).
  // The first submission sends a one-time activation email: click "Activate" in it.
  const FORM_ENDPOINT = "https://formsubmit.co/ajax/bknexvora@gmail.com";
  const FREQUENCIES = ["One-time", "Monthly", "Quarterly", "Annual contract"];
  const STORE = "nexvora_enquiry";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  function make(tag, props, ...children) {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...children);
    return el;
  }

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-show"), 2800);
  }

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Privacy popup and Google Analytics ----------
     Analytics loads only after Accept, and only on the live site. It counts page views, calls,
     WhatsApp taps and enquiries. Never pass names, phone numbers, messages or WhatsApp links
     to track(): Google does not allow personal data. */
  const GA_ID = "G-ETQ8LYEE89", LIVE = /(^|\.)nexvorafacility\.com$/.test(location.hostname);
  let track = () => {};
  function analytics(on) {
    window["ga-disable-" + GA_ID] = !on;
    track = () => {};
    if (!on) {
      const domain = location.hostname.replace(/^www\./, "");
      document.cookie.split("; ").forEach((c) => {
        const name = c.split("=")[0];
        if (/^_ga/.test(name)) document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
      });
      return;
    }
    if (!LIVE) return;
    if (!window.gtag) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", GA_ID);
      const tag = document.createElement("script");
      tag.async = true;
      tag.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
      document.head.append(tag);
    }
    track = (name, params) => window.gtag("event", name, params || {});
  }
  (function privacyPopup() {
    const KEY = "nexvora-privacy", policy = document.querySelector('footer li a[href*="privacy-policy"]');
    let saved = null, opener = null;
    try { saved = localStorage.getItem(KEY); } catch (_) { /* storage blocked: ask again on the next page */ }
    const box = document.createElement("section");
    box.className = "privacy";
    box.hidden = true;
    box.tabIndex = -1;
    box.setAttribute("aria-label", "Privacy choices");
    box.innerHTML = `<p class="privacy__title">Your privacy</p>
      <p>May we use Google Analytics cookies to count visits? The website works the same if you decline. <a href="${policy ? policy.getAttribute("href") : "privacy-policy"}">Read our privacy policy</a></p>
      <div><button type="button" data-answer="no">Decline</button><button type="button" data-answer="yes">Accept</button></div>`;
    document.body.prepend(box);
    box.addEventListener("click", (e) => {
      const answer = e.target.dataset.answer;
      if (!answer) return;
      try { localStorage.setItem(KEY, answer); } catch (_) { /* as above */ }
      analytics(answer === "yes");
      box.hidden = true;
      if (opener) opener.focus({ preventScroll: true });
    });
    if (policy) {
      const item = document.createElement("li");
      opener = Object.assign(document.createElement("button"), { type: "button", className: "privacy-link", textContent: "Privacy choices" });
      opener.addEventListener("click", () => { box.hidden = false; box.focus({ preventScroll: true }); });
      item.append(opener);
      policy.closest("li").after(item);
    }
    if (saved === "yes" || saved === "no") analytics(saved === "yes");
    else box.hidden = false;
  })();
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    if (a.href.startsWith("tel:")) track("phone_click");
    else if (a.href.startsWith("https://wa.me/")) track("whatsapp_click");
    else if (a.href.startsWith("mailto:")) track("email_click");
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = $("#menuBtn"), nav = $("#nav");
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Menu");
  }
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); menuBtn.focus(); }
  });

  /* ---------- Enquiry list (kept in this browser between pages) ---------- */
  let list = [];
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || "[]");
    if (Array.isArray(saved)) list = saved.filter((x) => x && x.id && x.title);
  } catch (_) { /* storage unavailable */ }

  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(list)); } catch (_) { /* storage unavailable */ }
    renderList();
  }

  function renderList() {
    $$("[data-count]").forEach((el) => { el.textContent = list.length; });
    $$(".svc").forEach((row) => {
      const added = list.some((x) => x.id === row.dataset.id);
      const btn = $("[data-add]", row);
      btn.textContent = added ? "Added" : "Add to enquiry";
      btn.setAttribute("aria-label", (added ? "Remove " : "Add ") + row.dataset.title + (added ? " from enquiry" : " to enquiry"));
      btn.classList.toggle("is-added", added);
    });
    const ul = $("#pickedList");
    if (!ul) return;
    $("#pickedEmpty").hidden = list.length > 0;
    ul.replaceChildren(...list.map((item) => {
      const select = make("select", { ariaLabel: "Frequency for " + item.title },
        ...FREQUENCIES.map((f) => make("option", { textContent: f, selected: f === item.freq })));
      select.addEventListener("change", () => { item.freq = select.value; save(); });
      const remove = make("button", { type: "button", textContent: "Remove", ariaLabel: "Remove " + item.title });
      remove.addEventListener("click", () => { list = list.filter((x) => x !== item); save(); });
      return make("li", {}, make("span", { textContent: item.title }), select, remove);
    }));
  }

  $$("[data-add]").forEach((btn) => btn.addEventListener("click", () => {
    const { id, title } = btn.closest(".svc").dataset;
    if (list.some((x) => x.id === id)) {
      list = list.filter((x) => x.id !== id);
      toast(title + " removed from your enquiry");
    } else {
      list.push({ id, title, freq: FREQUENCIES[0] });
      toast(title + " added to your enquiry");
    }
    save();
  }));

  /* ---------- Home page: pointing at a sector shows its photo ---------- */
  $$("#sectors li").forEach((li, _, all) => ["mouseenter", "focusin"].forEach((type) =>
    li.addEventListener(type, () => all.forEach((x) => x.classList.toggle("is-on", x === li)))));

  /* ---------- Services filter ---------- */
  $$('input[name="aud"]').forEach((radio) => radio.addEventListener("change", () => {
    $$(".svc").forEach((row) => {
      row.hidden = radio.value !== "all" && row.dataset.aud !== "both" && row.dataset.aud !== radio.value;
    });
    $$(".division").forEach((d) => { d.hidden = !$$(".svc", d).some((row) => !row.hidden); });
  }));

  /* ---------- Forms ---------- */
  function validate(form) {
    let first = null;
    $$("input, select, textarea", form).forEach((el) => {
      const v = el.value.trim();
      let bad = el.required && !v;
      if (v && el.type === "email") bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      if (v && el.type === "tel") bad = v.replace(/\D/g, "").length < 10;
      el.classList.toggle("is-invalid", bad);
      if (bad) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid");
      if (bad && !first) first = el;
    });
    if (first) { first.focus(); toast("Please check the highlighted fields"); }
    return !first;
  }
  document.addEventListener("input", (e) => {
    e.target.classList.remove("is-invalid");
    e.target.removeAttribute("aria-invalid");
  });

  function readForm(form) {
    const data = {};
    new FormData(form).forEach((v, k) => {
      if (k === "_honey" || !String(v).trim()) return;
      data[k] = data[k] ? data[k] + ", " + v : String(v);
    });
    if (form.id === "enquiry" && list.length) {
      data["Selected services"] = list.map((x, i) => `${i + 1}. ${x.title} (${x.freq})`).join("\n");
    }
    return data;
  }

  function whatsappLink(title, data) {
    const lines = [`*${title}* (Nexvora website)`].concat(Object.entries(data).map(([k, v]) => `${k}: ${v}`));
    return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  async function deliver(title, data) {
    // Stop waiting after 15 seconds, so the visitor is offered WhatsApp instead of an endless "Sending…".
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 15000);
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST", signal: stop.signal, keepalive: true,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.assign({}, data, {
        _subject: `New ${title} – nexvorafacility.com`,
        _template: "table",
        _captcha: "false",
        ...(data.Email && { _replyto: data.Email }),
        "Submitted from": location.href,
      })),
    });
    const json = await res.json().catch(() => ({}));
    clearTimeout(timer);
    if (!res.ok || String(json.success) !== "true") throw new Error(json.message || "Form service unavailable");
  }

  function showResult(form, sent, title, data) {
    const wa = make("a", {
      className: "btn", href: whatsappLink(title, data), target: "_blank", rel: "noopener",
      textContent: sent ? "Also send on WhatsApp" : "Send on WhatsApp",
    });
    const call = make("a", { className: "btn btn--alt", href: "tel:+" + CONTACT.whatsapp, textContent: "Call " + CONTACT.phone });
    const box = make("div", { className: "result", tabIndex: -1 },
      make("h2", { textContent: sent ? "Thank you. We have received your details." : "Your details may not have been sent" }),
      make("p", {
        textContent: sent
          ? `Our operations desk will contact you on ${data.Phone}.`
          : "The form service did not respond. Send the same details on WhatsApp, or call us.",
      }),
      make("div", { className: "actions" }, wa, call));
    form.hidden = true;
    form.after(box);
    box.focus();
  }

  $$(".js-form").forEach((form) => {
    const trap = make("input", { type: "text", name: "_honey", tabIndex: -1, autocomplete: "off", hidden: true });
    form.append(trap);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (trap.value || !validate(form)) return;
      const title = form.dataset.form, data = readForm(form), btn = $('[type="submit"]', form);
      btn.disabled = true;
      btn.textContent = "Sending…";
      let sent = true;
      try { await deliver(title, data); } catch (_) { sent = false; }
      track(sent ? "generate_lead" : "form_error", { form_name: title });
      showResult(form, sent, title, data);
      if (sent && form.id === "enquiry") { list = []; save(); }
    });
  });

  renderList();
})();
