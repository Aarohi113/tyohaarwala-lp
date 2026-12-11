/**
 * =========================================================
 * TYOHAARWALA CONFIGURATION (Edit your real business details here)
 * =========================================================
 */
const TYOHAARWALA_CONFIG = {
  whatsappNumber: "919876543210", // Country code + 10-digit number (no '+' or spaces)
  displayPhone: "+91 98765 43210",
  email: "orders@tyohaarwala.com",
  address: "Industrial Apparel Zone, India (Pan-India Shipping)",
};

document.addEventListener("DOMContentLoaded", () => {
  // Sync contact info into footer
  const phoneEl = document.getElementById("footerPhone");
  const emailEl = document.getElementById("footerEmail");
  const addressEl = document.getElementById("footerAddress");
  const yearEl = document.getElementById("currentYear");

  if (phoneEl) phoneEl.textContent = TYOHAARWALA_CONFIG.displayPhone;
  if (emailEl) emailEl.textContent = TYOHAARWALA_CONFIG.email;
  if (addressEl) addressEl.textContent = TYOHAARWALA_CONFIG.address;
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Direct WhatsApp links
  document.querySelectorAll(".js-whatsapp-direct").forEach((link) => {
    const msg =
      link.getAttribute("data-wa-message") ||
      "Hi Tyohaarwala! I would like to inquire about bulk & custom t-shirts.";
    link.setAttribute(
      "href",
      `https://wa.me/${TYOHAARWALA_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`
    );
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");
  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((navLink) => {
      navLink.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const wasOpen = item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        const otherBtn = other.querySelector(".faq-question");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Quote & Customize Modal
  const quoteModal = document.getElementById("quoteModal");
  const closeQuoteModalBtn = document.getElementById("closeQuoteModal");
  const quoteForm = document.getElementById("quoteForm");
  const quoteCategorySelect = document.getElementById("quoteCategory");
  const quoteSuccess = document.getElementById("quoteSuccess");
  const quoteSummaryText = document.getElementById("quoteSummaryText");
  const openWaFromSuccess = document.getElementById("openWaFromSuccess");

  function openQuoteModal(presetCategory) {
    if (!quoteModal) return;
    if (quoteForm && quoteSuccess) {
      quoteForm.hidden = false;
      quoteSuccess.hidden = true;
    }
    if (quoteCategorySelect && presetCategory) {
      const matchOption = Array.from(quoteCategorySelect.options).find((opt) =>
        presetCategory.toLowerCase().includes(opt.value.split(" ")[0].toLowerCase())
      );
      if (matchOption) {
        quoteCategorySelect.value = matchOption.value;
      }
    }
    quoteModal.hidden = false;
    quoteModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeQuoteModal() {
    if (!quoteModal) return;
    quoteModal.hidden = true;
    quoteModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-quote]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openQuoteModal(trigger.getAttribute("data-open-quote"));
    });
  });

  if (closeQuoteModalBtn) {
    closeQuoteModalBtn.addEventListener("click", closeQuoteModal);
  }
  if (quoteModal) {
    quoteModal.addEventListener("click", (e) => {
      if (e.target === quoteModal) closeQuoteModal();
    });
  }

  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const category = document.getElementById("quoteCategory").value;
      const quantity = document.getElementById("quoteQuantity").value;
      const name = document.getElementById("quoteName").value.trim();
      const phone = document.getElementById("quotePhone").value.trim();
      const notes = document.getElementById("quoteCity").value.trim();

      const waText = [
        "Namaste Tyohaarwala Team!",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Requirement: ${category}`,
        `Estimated Qty: ${quantity}`,
        notes ? `City / Details: ${notes}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const waUrl = `https://wa.me/${TYOHAARWALA_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        waText
      )}`;

      if (quoteSummaryText) {
        quoteSummaryText.textContent = `Thanks ${name}! Your inquiry for "${category}" (${quantity}) is ready. Click below to send it directly to our factory desk on WhatsApp.`;
      }
      if (openWaFromSuccess) {
        openWaFromSuccess.setAttribute("href", waUrl);
      }

      quoteForm.hidden = true;
      quoteSuccess.hidden = false;
    });
  }

  // Legal Modal (Privacy & Terms for Meta Ads)
  const legalModal = document.getElementById("legalModal");
  const closeLegalModalBtn = document.getElementById("closeLegalModal");
  const legalModalTitle = document.getElementById("legalModalTitle");
  const legalModalBody = document.getElementById("legalModalBody");

  const legalContent = {
    privacy: {
      title: "Privacy Policy",
      html: `<p>Tyohaarwala collects your name, phone number, and order preferences solely to share wholesale pricing, sample details, and custom t-shirt mockups requested by you.</p>
             <p>We never sell or rent your contact details to third parties. For data removal or support, contact <strong>${TYOHAARWALA_CONFIG.email}</strong>.</p>`,
    },
    terms: {
      title: "Terms & Bulk Return Policy",
      html: `<p><strong>Sample & Quality Assurance:</strong> Buyers can request a paid sample or live factory video inspection before confirming bulk dispatch.</p>
             <p><strong>Damaged / Wrong Print Replacement:</strong> Any manufacturing defect or transit mismatch reported with an unboxing video within 48 hours of delivery is eligible for replacement or credit note.</p>`,
    },
  };

  function closeLegalModal() {
    if (!legalModal) return;
    legalModal.hidden = true;
    legalModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-legal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-legal");
      const entry = legalContent[key];
      if (!entry || !legalModal) return;
      legalModalTitle.textContent = entry.title;
      legalModalBody.innerHTML = entry.html;
      legalModal.hidden = false;
      legalModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  if (closeLegalModalBtn) {
    closeLegalModalBtn.addEventListener("click", closeLegalModal);
  }
  if (legalModal) {
    legalModal.addEventListener("click", (e) => {
      if (e.target === legalModal) closeLegalModal();
    });
  }

  // Escape closes active modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeQuoteModal();
      closeLegalModal();
    }
  });
});
