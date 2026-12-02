/* ==========================================================================
   Ascent Studio — site behaviour
   Plain JavaScript. No libraries, no build step.
   ========================================================================== */
(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     1. Header: shadow on scroll + accessible mobile menu
     ------------------------------------------------------------------ */
  const header = $(".site-header");
  const toggle = $(".menu-toggle");
  const nav = $(".nav");

  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  updateHeader();
  addEventListener("scroll", updateHeader, { passive: true });

  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("click", (e) => !header.contains(e.target) && setMenu(false));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
  });
  matchMedia("(min-width: 901px)").addEventListener("change", () => setMenu(false));

  /* ------------------------------------------------------------------
     2. Scroll reveal
     Add a selector to this list to animate more elements on scroll.
     ------------------------------------------------------------------ */
  const revealSelectors = [
    ".section-head",
    ".two-col > *",
    ".service-list a",
    ".portfolio-tile",
    ".steps article",
    ".values-grid article",
    ".segments li",
    ".service-detail",
    ".statement-inner > *",
    ".cta-inner > div",
    ".contact-grid > *",
  ].join(",");

  const revealEls = $$(revealSelectors);
  if (reduceMotion || !("IntersectionObserver" in window)) {
    /* nothing to do: content is already visible */
  } else {
    revealEls.forEach((el) => {
      const siblings = revealEls.filter((other) => other.parentElement === el.parentElement);
      el.style.setProperty("--i", Math.min(siblings.indexOf(el), 5)); // stagger
      el.classList.add("reveal");
    });
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("is-visible");
          observer.unobserve(el);
          // hand control back to the element's normal hover styles
          setTimeout(() => {
            el.classList.remove("reveal", "is-visible");
            el.style.removeProperty("--i");
          }, 1400);
        }),
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------
     3. Home page: hero parallax + services marquee
     ------------------------------------------------------------------ */
  const visual = $(".hero-visual");
  if (visual && !reduceMotion && matchMedia("(pointer: fine)").matches) {
    visual.addEventListener("pointermove", (e) => {
      const r = visual.getBoundingClientRect();
      visual.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      visual.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    visual.addEventListener("pointerleave", () => {
      visual.style.setProperty("--px", 0);
      visual.style.setProperty("--py", 0);
    });
  }

  const track = $(".marquee-track");
  if (track && !reduceMotion) {
    // duplicate the items so the loop is seamless
    track.append(
      ...[...track.children].map((item) => {
        const copy = item.cloneNode(true);
        copy.setAttribute("aria-hidden", "true");
        return copy;
      }),
    );
  }

  /* ------------------------------------------------------------------
     4. Services page: highlight the chip of the section being read
     ------------------------------------------------------------------ */
  const chips = $$(".chip-nav .chip");
  if (chips.length && "IntersectionObserver" in window) {
    const chipFor = new Map(chips.map((chip) => [chip.getAttribute("href").slice(1), chip]));
    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          chips.forEach((chip) => chip.classList.remove("is-active"));
          const active = chipFor.get(entry.target.id);
          active?.classList.add("is-active");
          active?.scrollIntoView({ block: "nearest", inline: "center" });
        }),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    chipFor.forEach((_, id) => {
      const section = document.getElementById(id);
      if (section) spy.observe(section);
    });
  }

  /* ------------------------------------------------------------------
     5. Contact form: validates, then opens the visitor's email app.
        (No server needed. To send without an email app, see README.)
     ------------------------------------------------------------------ */
  const form = $("#project-form");
  if (form) {
    const EMAIL = "ascentstudio14@gmail.com";
    const status = $("#form-status");

    // Pre-select the service when arriving from services.html?service=...
    const requested = new URLSearchParams(location.search).get("service");
    const select = form.elements.service;
    if (requested && [...select.options].some((o) => o.value === requested)) select.value = requested;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        form.querySelector(":invalid").focus();
        return;
      }

      const d = Object.fromEntries(new FormData(form));
      const subject = `Project enquiry from ${d.name}${d.company ? " — " + d.company : ""}`;
      const body = [
        `Name: ${d.name}`,
        d.company ? `Business: ${d.company}` : null,
        `Email: ${d.email}`,
        `Industry: ${d.sector}`,
        `Service: ${d.service}`,
        "",
        "Project details:",
        d.message,
      ]
        .filter((line) => line !== null)
        .join("\n");

      status.hidden = false;
      status.innerHTML =
        "Your email app should open with the enquiry ready to send. If nothing opens, " +
        `<button type="button" class="link-btn">copy the enquiry</button> and email it to <a href="mailto:${EMAIL}">${EMAIL}</a>.`;
      status.querySelector("button").addEventListener("click", async (ev) => {
        try {
          await navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
          ev.target.textContent = "copied ✓";
        } catch {
          ev.target.textContent = "copy failed — please select the text manually";
        }
      });

      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }
})();
