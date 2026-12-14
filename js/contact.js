/**
 * ============================================================================
 * MAKKAR PG — ENQUIRY FORM VALIDATION & WHATSAPP INTEGRATION (ES6+)
 * Static-site friendly: validates inputs and opens a pre-filled WhatsApp
 * message to management (never falsely claims database storage).
 * ============================================================================
 */

(function () {
  "use strict";

  function validateField(input) {
    const val = input.value.trim();
    const type = input.dataset.validate;
    let valid = true;

    if (input.hasAttribute("required") && !val) {
      valid = false;
    } else if (type === "phone" && val) {
      const digits = val.replace(/\D/g, "");
      valid = digits.length >= 10 && digits.length <= 13;
    } else if (type === "email" && val) {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    }

    input.classList.toggle("is-invalid", !valid);
    input.classList.toggle("is-valid", valid && val.length > 0);
    return valid;
  }

  function handleEnquiryForm(form) {
    if (!form) return;

    const inputs = form.querySelectorAll("input, select, textarea");
    inputs.forEach((inp) => {
      inp.addEventListener("blur", () => validateField(inp));
      inp.addEventListener("input", () => {
        if (inp.classList.contains("is-invalid")) validateField(inp);
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      let allValid = true;
      inputs.forEach((inp) => {
        if (!validateField(inp)) allValid = false;
      });

      const feedbackEl = form.querySelector("[data-form-feedback]");
      if (!allValid) {
        if (feedbackEl) {
          feedbackEl.innerHTML =
            '<div class="alert alert-danger py-2 small mb-0" role="alert">Please check the highlighted fields before sending your enquiry.</div>';
        }
        return;
      }

      const data = new FormData(form);
      const name = (data.get("fullName") || "").toString().trim();
      const phone = (data.get("phone") || "").toString().trim();
      const email = (data.get("email") || "").toString().trim();
      const roomType = (data.get("roomType") || "Not specified").toString().trim();
      const moveInDate = (data.get("moveInDate") || "Flexible").toString().trim();
      const occupants = (data.get("occupants") || "1").toString().trim();
      const message = (data.get("message") || "").toString().trim();

      const waLines = [
        "Hello Makkar PG Management,",
        `Name: ${name}`,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : null,
        `Preferred Room: ${roomType}`,
        `Expected Move-in: ${moveInDate}`,
        `Occupants: ${occupants}`,
        message ? `Note: ${message}` : null
      ]
        .filter(Boolean)
        .join("\n");

      const waUrl = window.buildWhatsAppUrl(waLines);

      if (feedbackEl) {
        feedbackEl.innerHTML = `
          <div class="alert alert-success py-2 small mb-0" role="status">
            <strong>Details validated!</strong> Opening WhatsApp with your pre-filled enquiry.
            If it does not open automatically, <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="fw-semibold text-decoration-underline">click here to send on WhatsApp</a>.
          </div>`;
      }

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    handleEnquiryForm(document.getElementById("mainEnquiryForm"));
    handleEnquiryForm(document.getElementById("modalEnquiryForm"));
  });
})();
