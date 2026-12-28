/* ==========================================================================
   Strikingly Clear Windows — Main Script
   --------------------------------------------------------------------------
   Plain JavaScript, no libraries. Each feature lives in its own function
   and is started from init() at the bottom of this file.

   TABLE OF CONTENTS
   1. Settings (edit these)
   2. Mobile Navigation
   3. Sticky Header Shadow
   4. Footer Year
   5. Quote Form (validation + email)
   6. Init
   ========================================================================== */


/* ==========================================================================
   1. SETTINGS
   ========================================================================== */
const SETTINGS = {
  // PLACEHOLDER: email address that receives quote requests
  quoteEmail: "info@strikinglyclear.com",
  quoteSubject: "Free Quote Request (Winter Special) — Strikingly Clear Windows",
  // How far (px) the page must scroll before the header gets a shadow
  headerShadowOffset: 10,
};


/* ==========================================================================
   2. MOBILE NAVIGATION
   Opens/closes the dropdown menu on small screens.
   ========================================================================== */
function initMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  const setOpen = (isOpen) => {
    nav.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", () => {
    setOpen(!nav.classList.contains("is-open"));
  });

  // Close the menu after a link is tapped
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  // Close the menu with the Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}


/* ==========================================================================
   3. STICKY HEADER SHADOW
   Adds a subtle shadow to the header once the user scrolls.
   ========================================================================== */
function initHeaderShadow() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const update = () => {
    header.classList.toggle("is-scrolled", window.scrollY > SETTINGS.headerShadowOffset);
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
}


/* ==========================================================================
   4. FOOTER YEAR
   Keeps the copyright year current automatically.
   ========================================================================== */
function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}


/* ==========================================================================
   5. QUOTE FORM
   There is no backend yet, so on a valid submit we open the visitor's
   email app with the quote details pre-filled.

   LATER: to use a form service (Formspree, Netlify Forms, etc.), replace
   sendQuote() with a fetch() call to that service.
   ========================================================================== */
function initQuoteForm() {
  const form = document.getElementById("quote-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors(form);

    const data = Object.fromEntries(new FormData(form).entries());
    const errors = validateQuote(data);

    if (Object.keys(errors).length > 0) {
      showErrors(form, errors);
      setStatus(status, "Please fix the highlighted fields.", "error");
      return;
    }

    sendQuote(data);
    setStatus(
      status,
      "Thanks! Your email app should open with your request. If it doesn't, please call or email us directly.",
      "success"
    );
    form.reset();
  });
}

/* Returns an object of { fieldName: "error message" } */
function validateQuote(data) {
  const errors = {};
  const phoneDigits = (data.phone || "").replace(/\D/g, "");

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }
  if (phoneDigits.length < 10) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!data.address || !data.address.trim()) {
    errors.address = "Please enter your address or neighborhood.";
  }

  return errors;
}

/* Builds a mailto: link and opens it */
function sendQuote(data) {
  const body = [
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email || "(not provided)"}`,
    `Address / Neighborhood: ${data.address}`,
    `Property Type: ${data.property}`,
    "",
    "Details:",
    data.message || "(none)",
  ].join("\n");

  const mailto =
    `mailto:${SETTINGS.quoteEmail}` +
    `?subject=${encodeURIComponent(SETTINGS.quoteSubject)}` +
    `&body=${encodeURIComponent(body)}`;

  window.location.href = mailto;
}

/* ---------- Form helpers ---------- */
function showErrors(form, errors) {
  Object.entries(errors).forEach(([field, message], index) => {
    const input = form.elements[field];
    if (!input) return;

    const row = input.closest(".form-row");
    row.classList.add("has-error");
    input.setAttribute("aria-invalid", "true");

    const msg = document.createElement("p");
    msg.className = "field-error";
    msg.textContent = message;
    row.appendChild(msg);

    if (index === 0) input.focus(); // focus the first problem field
  });
}

function clearErrors(form) {
  form.querySelectorAll(".has-error").forEach((row) => row.classList.remove("has-error"));
  form.querySelectorAll(".field-error").forEach((msg) => msg.remove());
  form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
}

function setStatus(el, message, type) {
  el.textContent = message;
  el.classList.remove("is-error", "is-success");
  el.classList.add(type === "error" ? "is-error" : "is-success");
}


/* ==========================================================================
   6. INIT
   ========================================================================== */
function init() {
  initMobileNav();
  initHeaderShadow();
  initFooterYear();
  initQuoteForm();
}

document.addEventListener("DOMContentLoaded", init);
