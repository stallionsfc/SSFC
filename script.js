/* ===================================================================
   STEADFAST STALLIONS FC — Behaviour (v2)
   Reads from SITE_CONFIG (config.js). Edit config.js for content;
   edit this file only if you want to change how things behave.
   =================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  initNav();
  initNavDropdowns();
  initFormToggles();
  initContactForm();
  initKitGrid();
  initRulesPage();
  initTabbedPanels();
  initRevealAnimations();
});

/* ---------------------------------------------------------------
   Apply config values into the DOM (links, contact details, forms)
   --------------------------------------------------------------- */
function applyConfig() {
  const cfg = SITE_CONFIG;

  // WhatsApp links
  document.querySelectorAll("[data-whatsapp-link]").forEach(el => {
    el.href = cfg.whatsapp.groupLink;
  });
  document.querySelectorAll("[data-whatsapp-admin]").forEach(el => {
    el.href = cfg.whatsapp.adminNumber;
  });
  document.querySelectorAll("[data-whatsapp-admin-display]").forEach(el => {
    el.textContent = cfg.whatsapp.adminDisplay;
  });
  document.querySelectorAll("[data-whatsapp-admin-name]").forEach(el => {
    el.textContent = cfg.whatsapp.adminName;
  });

  // Contact details
  document.querySelectorAll("[data-contact-email]").forEach(el => {
    el.textContent = cfg.contact.email;
  });
  document.querySelectorAll("[data-contact-email-link]").forEach(el => {
    el.href = `mailto:${cfg.contact.email}`;
  });
  document.querySelectorAll("[data-contact-phone]").forEach(el => {
    el.textContent = cfg.contact.phoneDisplay;
  });
  document.querySelectorAll("[data-contact-phone-link]").forEach(el => {
    el.href = cfg.contact.phoneLink;
  });
  document.querySelectorAll("[data-contact-location]").forEach(el => {
    el.textContent = cfg.contact.location;
  });
  document.querySelectorAll("[data-contact-instagram]").forEach(el => {
    el.href = cfg.contact.instagram;
  });
  document.querySelectorAll("[data-contact-instagram-handle]").forEach(el => {
    el.textContent = cfg.contact.instagramHandle;
  });

  // Embedded forms (community interest form + jersey interest form)
  applyFormEmbed("interest", cfg.interestForm);
  applyFormEmbed("jersey", cfg.jerseyForm);

  // Founded year / club name everywhere
  document.querySelectorAll("[data-club-name]").forEach(el => el.textContent = cfg.club.name);
  document.querySelectorAll("[data-club-founded]").forEach(el => el.textContent = cfg.club.founded);
}

/* ---------------------------------------------------------------
   Embed a Google Form (or show a fallback link if not set yet).
   formKey matches the data-*-frame / data-*-fallback attribute prefix,
   e.g. "interest" -> [data-interest-form-frame], "jersey" -> [data-jersey-form-frame]
   --------------------------------------------------------------- */
function applyFormEmbed(formKey, formCfg) {
  const frame = document.querySelector(`[data-${formKey}-form-frame]`);
  const fallback = document.querySelector(`[data-${formKey}-form-fallback]`);
  if (!frame && !fallback) return; // this form isn't on the current page

  if (formCfg.embedUrl && formCfg.embedUrl.trim() !== "") {
    if (frame) {
      frame.src = formCfg.embedUrl;
      frame.classList.remove("sr-only");
      frame.style.display = "block";
    }
    if (fallback) fallback.style.display = "none";
  } else {
    if (frame) frame.style.display = "none";
    if (fallback) {
      fallback.style.display = "block";
      const link = fallback.querySelector("[data-form-fallback-link]");
      if (link) link.href = formCfg.fallbackUrl;
    }
  }
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ---------------------------------------------------------------
   Nav: scroll state, mobile drawer, active link highlight
   --------------------------------------------------------------- */
function initNav() {
  const navbar = document.querySelector(".navbar");
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  const scrim = document.querySelector(".nav-scrim");

  const setScrolled = () => {
    if (window.scrollY > 24) navbar.classList.add("is-scrolled");
    else navbar.classList.remove("is-scrolled");
  };
  setScrolled();
  window.addEventListener("scroll", setScrolled, { passive: true });

  const openMenu = () => {
    toggle.classList.add("open");
    links.classList.add("open");
    scrim.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
  };
  const closeMenu = () => {
    toggle.classList.remove("open");
    links.classList.remove("open");
    scrim.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    toggle.classList.contains("open") ? closeMenu() : openMenu();
  });
  scrim.addEventListener("click", closeMenu);
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));

  // Active section highlight (only relevant on the homepage, where nav
  // links are #anchors). On standalone pages the active link is set
  // statically via the "active" class in the HTML.
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a[href^='#']");

  if (sections.length > 0) {
    const onScrollSpy = () => {
      let current = sections[0]?.id;
      sections.forEach(sec => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 120) current = sec.id;
      });
      navAnchors.forEach(a => {
        a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
      });
    };
    window.addEventListener("scroll", onScrollSpy, { passive: true });
    onScrollSpy();
  }
}

/* ---------------------------------------------------------------
   Interest-form / jersey-form inline toggles (show/hide embedded
   Google Form). Any button with [data-toggle-form] pointing at a
   sibling [data-form-wrap] via a shared wrapper works.
   --------------------------------------------------------------- */
/* ---------------------------------------------------------------
   Nav dropdown ("Booking" group). Click/tap to open — no hover
   dependency, so this behaves the same on touch devices as desktop.
   Desktop: shows a small popup menu. Mobile: expands inline as an
   accordion within the drawer (handled purely via CSS classes).
   --------------------------------------------------------------- */
function initNavDropdowns() {
  const dropdowns = document.querySelectorAll(".nav-dropdown");
  if (!dropdowns.length) return;

  const closeAll = () => {
    dropdowns.forEach(d => {
      d.classList.remove("open");
      d.querySelector(".nav-dropdown-toggle")?.setAttribute("aria-expanded", "false");
    });
  };

  dropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector(".nav-dropdown-toggle");
    if (!toggle) return;

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = dropdown.classList.contains("open");
      closeAll();
      if (!isOpen) {
        dropdown.classList.add("open");
        toggle.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Close when clicking anywhere outside an open dropdown
  document.addEventListener("click", closeAll);

  // Close on Escape for keyboard users
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
  });
}

function initFormToggles() {
  document.querySelectorAll("[data-toggle-form]").forEach(btn => {
    const wrap = btn.closest(".community-card, .form-card")?.querySelector("[data-form-wrap]");
    if (!wrap) return;

    btn.addEventListener("click", () => {
      const isHidden = wrap.style.display === "none" || wrap.style.display === "";
      wrap.style.display = isHidden ? "block" : "none";
      btn.textContent = isHidden ? "Hide form" : btn.dataset.toggleForm;
      if (isHidden) wrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
}

/* ---------------------------------------------------------------
   Contact form (front-end only demo submit)
   --------------------------------------------------------------- */
function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;
  const success = document.querySelector("[data-contact-success]");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    success.classList.add("show");
    form.reset();
    success.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

/* ---------------------------------------------------------------
   Scroll-reveal for cards/sections
   --------------------------------------------------------------- */
function initRevealAnimations() {
  // Animation is a progressive enhancement only: elements are visible by
  // default (see .reveal in CSS). We add "pre-animate" just before observing
  // so that if IntersectionObserver is unsupported, or an element is already
  // in the viewport, or this script fails to run, content is NEVER hidden.
  if (!("IntersectionObserver" in window)) return;

  const revealables = document.querySelectorAll(
    ".step-card, .value-item, .community-card, .rule-group, .schedule-row, .jersey-card, .instagram-item"
  );
  revealables.forEach(el => el.classList.add("reveal"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

  revealables.forEach(el => {
    // If already in (or above) the viewport on load, skip animating it —
    // avoids a flash/hide on first paint for above-the-fold content.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add("in-view");
      return;
    }
    el.classList.add("pre-animate");
    observer.observe(el);

    // Safety net: guarantee visibility even if the observer never fires
    // (e.g. programmatic full-page capture, unusual scroll containers,
    // or any environment that doesn't dispatch normal scroll/intersection
    // events). Content must never depend on animation to be readable.
    setTimeout(() => el.classList.add("in-view"), 1500);
  });
}

/* ---------------------------------------------------------------
   Hero kit grid — small animated status pips for visual interest
   --------------------------------------------------------------- */
function initKitGrid() {
  const grid = document.querySelector("[data-hero-kit-grid]");
  if (!grid) return;

  const states = ["paid", "paid", "paid", "paid", "paid", "paid", "pending", "pending", "open", "open"];
  grid.innerHTML = "";
  for (let i = 0; i < 10; i++) {
    const isDark = i < 5;
    const slot = document.createElement("div");
    slot.className = `kit-slot ${isDark ? "dark" : "light"}`;
    slot.innerHTML = `${(i % 5) + 1}<span class="pip ${states[i]}"></span>`;
    grid.appendChild(slot);
  }
}

/* ---------------------------------------------------------------
   Inline icon helpers (kept tiny, no external icon font needed)
   --------------------------------------------------------------- */
function iconClock() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>`;
}
function iconPin() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s7-7.4 7-12a7 7 0 1 0-14 0c0 4.6 7 12 7 12Z"/><circle cx="12" cy="9" r="2.4"/></svg>`;
}
function iconWhatsapp() {
  return `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.2-.7.9-.9 1.1-.2.2-.3.2-.6.1-.8-.4-1.6-.9-2.3-1.6-.6-.6-1.1-1.3-1.6-2.1-.1-.2 0-.4.1-.5.2-.2.5-.5.7-.8.2-.2.2-.4.1-.6-.1-.2-.7-1.6-.9-2.1-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.7.7-1.1 1.6-1.1 2.5.1 1.1.5 2.2 1.2 3.2 1.4 2 3.2 3.6 5.4 4.5 2.6 1.1 2.6.7 3.1.6.5-.1 1.6-.7 1.8-1.4.2-.7.2-1.3.1-1.4-.1-.1-.2-.2-.4-.3Z"/><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Z"/></svg>`;
}
function iconCheck() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 6 9 17l-5-5"/></svg>`;
}

/* ===================================================================
   RULES OF PLAY PAGE (rules.html)
   =================================================================== */
function initRulesPage() {
  const gamePanel = document.querySelector("[data-rules-source='game']");
  const conductPanel = document.querySelector("[data-rules-source='conduct']");
  if (!gamePanel && !conductPanel) return; // not on the Rules of Play page

  const cfg = SITE_CONFIG.rules;

  if (gamePanel) gamePanel.innerHTML = buildRuleGroups(cfg.game, false);
  if (conductPanel) conductPanel.innerHTML = buildRuleGroups(cfg.conduct, true);
}

/* ---------------------------------------------------------------
   Generic tab/panel switcher — works on any page using the
   .rules-tab / .rules-panel pattern (Rules of Play, Cancellations
   & Refunds, or any future tabbed page), regardless of whether the
   panel content is config-driven or static HTML.
   --------------------------------------------------------------- */
function initTabbedPanels() {
  const tabs = document.querySelectorAll(".rules-tab");
  const panels = document.querySelectorAll(".rules-panel");
  if (!tabs.length || !panels.length) return;

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.rulesTab;
      tabs.forEach(t => t.classList.toggle("active", t === tab));
      panels.forEach(p => p.classList.toggle("active", p.dataset.rulesPanel === target));
    });
  });
}

function buildRuleGroups(groups, isCommunity) {
  return groups.map((group, i) => `
    <div class="rule-group ${isCommunity ? "community-style" : ""}">
      <h3><span class="num">${i + 1}</span> ${escapeHtml(group.title)}</h3>
      <ul class="rule-list">
        ${group.points.map(point => `<li>${iconCheck()}<span>${escapeHtml(point)}</span></li>`).join("")}
      </ul>
    </div>
  `).join("");
}
