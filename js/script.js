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
  // Quote form delivery (Web3Forms, free plan: 250 submissions a month).
  // The access key is meant to be public: it can only send to the inbox it
  // was created for (info@strikinglyclear.com). The receiving address is
  // managed in the Web3Forms dashboard, not here.
  web3formsKey: "77206a3d-5d99-438c-8151-56e22bad9810",
  web3formsEndpoint: "https://api.web3forms.com/submit",
  quoteSubject: "Free Quote Request (Winter Special) — Strikingly Clear Windows",
  // Shown to visitors if the form can't be sent
  contactPhone: "(802) 565-2118",
  contactEmail: "info@strikinglyclear.com",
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
   Validates the form, then sends it in the background to Web3Forms, which
   emails it to info@strikinglyclear.com. The visitor stays on the page.
   ========================================================================== */
function initQuoteForm() {
  const form = document.getElementById("quote-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  const button = form.querySelector('button[type="submit"]');
  const buttonLabel = button ? button.textContent : "";
  let sending = false;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending) return; // ignore double-clicks while a request is in flight
    clearErrors(form);

    const data = Object.fromEntries(new FormData(form).entries());
    const errors = validateQuote(data);

    if (Object.keys(errors).length > 0) {
      showErrors(form, errors);
      setStatus(status, "Please fix the highlighted fields.", "error");
      return;
    }

    sending = true;
    if (button) {
      button.disabled = true;
      button.textContent = "Sending…";
    }
    setStatus(status, "Sending your request…", "info");

    try {
      await sendQuote(data);
      setStatus(
        status,
        "Thanks! Your quote request has been sent. We'll be in touch within one business day.",
        "success"
      );
      form.reset();
    } catch (error) {
      setStatus(
        status,
        `Sorry, your request couldn't be sent. Please call us at ${SETTINGS.contactPhone} ` +
          `or email ${SETTINGS.contactEmail}.`,
        "error"
      );
    } finally {
      sending = false;
      if (button) {
        button.disabled = false;
        button.textContent = buttonLabel;
      }
    }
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

/* Sends the quote to Web3Forms. Resolves on success, throws on any failure.
   The labels below become the row names in the email you receive. */
async function sendQuote(data) {
  // Spam trap: real visitors never see the hidden "botcheck" box. If it is
  // ticked, a bot filled in the form, so pretend it worked and send nothing.
  if (data.botcheck) return;

  const email = (data.email || "").trim();
  const payload = {
    access_key: SETTINGS.web3formsKey,
    subject: SETTINGS.quoteSubject,
    from_name: "Strikingly Clear Windows Website",
    "Name": data.name.trim(),
    "Phone": data.phone.trim(),
    "Email": email || "(not provided)",
    "Address / Neighborhood": data.address.trim(),
    "Property Type": data.property,
    "Details": (data.message || "").trim() || "(none)",
  };
  // Lets you hit Reply in your inbox to answer the customer directly
  if (email) payload.replyto = email;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(SETTINGS.web3formsEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.success) {
      throw new Error(result.message || `Web3Forms error ${response.status}`);
    }
  } finally {
    clearTimeout(timeout);
  }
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
    msg.id = `${input.id}-error`;
    msg.textContent = message;
    row.appendChild(msg);
    // Screen readers read the error when the field is focused
    input.setAttribute("aria-describedby", msg.id);

    if (index === 0) input.focus(); // focus the first problem field
  });
}

function clearErrors(form) {
  form.querySelectorAll(".has-error").forEach((row) => row.classList.remove("has-error"));
  form.querySelectorAll(".field-error").forEach((msg) => msg.remove());
  form.querySelectorAll("[aria-invalid]").forEach((el) => {
    el.removeAttribute("aria-invalid");
    el.removeAttribute("aria-describedby");
  });
}

function setStatus(el, message, type) {
  el.textContent = message;
  el.classList.remove("is-error", "is-success");
  if (type === "error") el.classList.add("is-error");
  if (type === "success") el.classList.add("is-success");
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
