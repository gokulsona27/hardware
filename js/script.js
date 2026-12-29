/**
 * Your Hardware Shop — Plain Vanilla JavaScript
 * No frameworks, no build step, no API keys required.
 *
 * HOW TO CUSTOMIZE:
 * 1. Update SHOP_CONFIG below with your shop name, phone, WhatsApp number, and email.
 * 2. Add, edit, or remove items inside the CATEGORIES array.
 */

const SHOP_CONFIG = {
  shopName: "Your Hardware Shop",
  // Phone link format (include country code, no spaces)
  phoneHref: "tel:+910000000000",
  phoneDisplay: "+91 00000 00000",
  // Digits only for WhatsApp links (country code + number, no '+' or spaces)
  whatsappNumber: "910000000000",
  email: "hello@example.com",
};

/**
 * Product Categories
 * group: "tools" | "utilities" | "supplies"
 * section: "featured" (photo card) | "more" (icon frame card)
 * image: relative path inside assets/images/ (used for featured cards)
 * icon: SVG icon key for icon-frame cards ("bolt" | "roller" | "helmet" | "trowel")
 */
const CATEGORIES = [
  {
    id: "power-tools",
    name: "Power Tools",
    group: "tools",
    groupLabel: "Tools",
    section: "featured",
    image: "assets/images/power-tools.jpg",
    imageAlt: "Cordless drill, carbide saw blade, and driver bit set on a dark workbench",
    items: "Drills · Grinders · Saws · Impact drivers · Drill & driver bits",
    keywords: ["cordless", "drill", "grinder", "saw", "blade", "impact", "driver", "bits", "machine"],
  },
  {
    id: "hand-tools",
    name: "Hand Tools",
    group: "tools",
    groupLabel: "Tools",
    section: "featured",
    image: "assets/images/hand-tools.jpg",
    imageAlt: "Combination wrenches, claw hammer, pliers, and measuring tape on charcoal concrete",
    items: "Wrenches · Hammers · Pliers · Screwdrivers · Tape measures",
    keywords: ["wrench", "spanner", "hammer", "plier", "screwdriver", "tape", "measure", "cutter", "level"],
  },
  {
    id: "electrical-lighting",
    name: "Electrical & Lighting",
    group: "utilities",
    groupLabel: "Electrical & Plumbing",
    section: "featured",
    image: "assets/images/electrical.jpg",
    imageAlt: "Coiled copper wiring, circuit breaker, junction box, and digital clamp meter",
    items: "Wires · Switches · Breakers · Conduits · LED lights · Meters",
    keywords: ["wire", "cable", "copper", "switch", "socket", "mcb", "breaker", "conduit", "led", "bulb", "light", "meter"],
  },
  {
    id: "plumbing-fittings",
    name: "Plumbing & Fittings",
    group: "utilities",
    groupLabel: "Electrical & Plumbing",
    section: "featured",
    image: "assets/images/plumbing.jpg",
    imageAlt: "Brass ball valves, copper elbows, threaded steel pipe fittings, and pipe wrench",
    items: "Pipes · Brass valves · Elbows · Taps · Couplings · Sealant tape",
    keywords: ["pipe", "pvc", "cpvc", "brass", "valve", "elbow", "tap", "faucet", "fitting", "wrench", "leak", "sealant", "teflon"],
  },
  {
    id: "fasteners-hardware",
    name: "Fasteners & Hardware",
    group: "supplies",
    groupLabel: "Supplies & Safety",
    section: "more",
    icon: "bolt",
    items: "Bolts · Nuts · Washers · Wall anchors · Hinges · Locks",
    keywords: ["bolt", "nut", "screw", "washer", "nail", "anchor", "hinge", "lock", "padlock", "latch", "bracket"],
  },
  {
    id: "paints-adhesives",
    name: "Paints & Adhesives",
    group: "supplies",
    groupLabel: "Supplies & Safety",
    section: "more",
    icon: "roller",
    items: "Primers · Wall paints · Brushes · Rollers · Epoxy · Silicones",
    keywords: ["paint", "primer", "emulsion", "enamel", "brush", "roller", "thinner", "glue", "epoxy", "adhesive", "silicone", "putty"],
  },
  {
    id: "safety-workwear",
    name: "Safety & Workwear",
    group: "supplies",
    groupLabel: "Supplies & Safety",
    section: "more",
    icon: "helmet",
    items: "Helmets · Work gloves · Safety glasses · Vests · Dust masks",
    keywords: ["safety", "ppe", "helmet", "glove", "goggles", "glasses", "vest", "mask", "boots", "harness"],
  },
  {
    id: "building-supplies",
    name: "Building Supplies",
    group: "supplies",
    groupLabel: "Supplies & Safety",
    section: "more",
    icon: "trowel",
    items: "Trowels · Masonry tools · Tarpaulins · Ropes · Buckets · Ladders",
    keywords: ["cement", "trowel", "masonry", "tarp", "tarpaulin", "rope", "bucket", "ladder", "mesh", "wire mesh", "construction"],
  },
];

/* Minimal geometric inline SVGs for the 4 icon-frame category cards */
const CATEGORY_ICONS = {
  bolt: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <polygon points="32,8 52,20 52,44 32,56 12,44 12,20"/>
    <circle cx="32" cy="32" r="10"/>
    <line x1="25" y1="32" x2="39" y2="32"/>
  </svg>`,
  roller: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <rect x="10" y="12" width="36" height="14" rx="2"/>
    <path d="M46 19h6v12H30v8"/>
    <rect x="26" y="39" width="8" height="16" rx="2"/>
  </svg>`,
  helmet: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <path d="M12 38a20 20 0 0 1 40 0"/>
    <path d="M27 18v-5h10v5"/>
    <line x1="32" y1="18" x2="32" y2="38"/>
    <rect x="8" y="38" width="48" height="7" rx="2"/>
  </svg>`,
  trowel: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <polygon points="10,48 34,14 54,34"/>
    <path d="M36 40l8 8"/>
    <path d="M44 48l6 6"/>
    <line x1="26" y1="34" x2="36" y2="40"/>
  </svg>`,
};

/* Helpers
   -------------------------------------------------------------------------- */
function buildWhatsAppUrl(message) {
  const base = `https://wa.me/${SHOP_CONFIG.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function createCategoryCard(cat) {
  const article = document.createElement("article");
  article.className = "cat-card";

  let mediaMarkup = "";
  if (cat.section === "featured" && cat.image) {
    mediaMarkup = `
      <div class="cat-media">
        <img
          src="${escapeHtml(cat.image)}"
          alt="${escapeHtml(cat.imageAlt || cat.name)}"
          loading="lazy"
          referrerpolicy="no-referrer"
        />
      </div>
    `;
  } else {
    const svg = CATEGORY_ICONS[cat.icon] || CATEGORY_ICONS.bolt;
    mediaMarkup = `<div class="cat-media cat-media--icon">${svg}</div>`;
  }

  article.innerHTML = `
    ${mediaMarkup}
    <div class="cat-body">
      <p class="cat-group-label">${escapeHtml(cat.groupLabel)}</p>
      <h4 class="cat-title">${escapeHtml(cat.name)}</h4>
      <p class="cat-items">${escapeHtml(cat.items)}</p>
      <div class="cat-footer">
        <span class="cat-price-note">Ask for price</span>
        <button type="button" class="cat-action" data-enquire-category="${escapeHtml(cat.name)}">
          Enquire
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>
    </div>
  `;

  // Clean fallback container if an image ever fails to load
  const img = article.querySelector("img");
  if (img) {
    img.addEventListener("error", () => {
      const mediaBox = img.parentElement;
      if (mediaBox) {
        mediaBox.innerHTML = `<div class="cat-media-fallback"><span>${escapeHtml(cat.name)}</span></div>`;
      }
    });
  }

  return article;
}

/* Initialize Shop Details
   -------------------------------------------------------------------------- */
function applyShopConfig() {
  document.querySelectorAll("[data-shop-name]").forEach((el) => {
    el.textContent = SHOP_CONFIG.shopName;
  });

  document.querySelectorAll("[data-call-link]").forEach((el) => {
    el.setAttribute("href", SHOP_CONFIG.phoneHref);
  });

  document.querySelectorAll("[data-phone-display]").forEach((el) => {
    el.textContent = SHOP_CONFIG.phoneDisplay;
  });

  document.querySelectorAll("[data-email-link]").forEach((el) => {
    el.setAttribute("href", `mailto:${SHOP_CONFIG.email}`);
  });

  document.querySelectorAll("[data-email-display]").forEach((el) => {
    el.textContent = SHOP_CONFIG.email;
  });

  const defaultWaText = `Hello ${SHOP_CONFIG.shopName}, I would like to enquire about product availability.`;
  const waHref = buildWhatsAppUrl(defaultWaText);
  document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
    el.setAttribute("href", waHref);
  });

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* Mobile Navigation Menu
   -------------------------------------------------------------------------- */
function setupMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  function setMenuOpen(isOpen) {
    toggle.setAttribute("aria-expanded", String(isOpen));
    menu.hidden = !isOpen;
  }

  toggle.addEventListener("click", () => {
    const currentlyOpen = toggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!currentlyOpen);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      toggle.focus();
    }
  });
}

/* Product Categories Search & Filter
   -------------------------------------------------------------------------- */
function setupCatalog() {
  const searchInput = document.getElementById("category-search");
  const clearBtn = document.getElementById("search-clear");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const resultsCount = document.getElementById("results-count");

  const featuredGroup = document.getElementById("featured-group");
  const featuredGrid = document.getElementById("featured-grid");
  const moreGroup = document.getElementById("more-group");
  const moreGrid = document.getElementById("more-grid");
  const emptyState = document.getElementById("empty-state");
  const resetBtn = document.getElementById("reset-filters");

  const categorySelect = document.getElementById("enquiry-category");
  const enquiryMessage = document.getElementById("enquiry-message");
  const enquiryName = document.getElementById("enquiry-name");

  if (!featuredGrid || !moreGrid) return;

  // Populate category dropdown in the contact form
  if (categorySelect) {
    CATEGORIES.forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat.name;
      option.textContent = cat.name;
      categorySelect.appendChild(option);
    });
  }

  let activeFilter = "all";
  let searchQuery = "";

  function render() {
    const query = searchQuery.trim().toLowerCase();

    const filtered = CATEGORIES.filter((cat) => {
      const matchesGroup = activeFilter === "all" || cat.group === activeFilter;
      if (!matchesGroup) return false;
      if (!query) return true;

      const haystack = [
        cat.name,
        cat.groupLabel,
        cat.items,
        ...(cat.keywords || []),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    const featuredItems = filtered.filter((c) => c.section === "featured");
    const moreItems = filtered.filter((c) => c.section !== "featured");

    featuredGrid.innerHTML = "";
    moreGrid.innerHTML = "";

    featuredItems.forEach((cat) => featuredGrid.appendChild(createCategoryCard(cat)));
    moreItems.forEach((cat) => moreGrid.appendChild(createCategoryCard(cat)));

    if (featuredGroup) featuredGroup.hidden = featuredItems.length === 0;
    if (moreGroup) moreGroup.hidden = moreItems.length === 0;
    if (emptyState) emptyState.hidden = filtered.length > 0;

    if (clearBtn) clearBtn.hidden = query.length === 0;

    if (resultsCount) {
      if (filtered.length === CATEGORIES.length && !query && activeFilter === "all") {
        resultsCount.textContent = `Showing all ${CATEGORIES.length} categories`;
      } else {
        const noun = filtered.length === 1 ? "category" : "categories";
        resultsCount.textContent = `Showing ${filtered.length} of ${CATEGORIES.length} ${noun}`;
      }
    }
  }

  // Handle "Enquire" click on category cards via event delegation
  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-enquire-category]");
    if (!btn) return;
    const categoryName = btn.getAttribute("data-enquire-category");

    if (categorySelect && categoryName) {
      categorySelect.value = categoryName;
    }
    if (enquiryMessage && !enquiryMessage.value.trim()) {
      enquiryMessage.value = `I would like to check availability and prices for items under ${categoryName}.`;
    }

    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
    if (enquiryName) {
      window.setTimeout(() => enquiryName.focus({ preventScroll: true }), 420);
    }
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      render();
    });
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchQuery = "";
      render();
      searchInput.focus();
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.getAttribute("data-filter") || "all";
      filterBtns.forEach((other) => {
        const isCurrent = other === btn;
        other.classList.toggle("is-active", isCurrent);
        other.setAttribute("aria-pressed", String(isCurrent));
      });
      render();
    });
  });

  if (resetBtn && searchInput) {
    resetBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchQuery = "";
      activeFilter = "all";
      filterBtns.forEach((btn) => {
        const isAll = btn.getAttribute("data-filter") === "all";
        btn.classList.toggle("is-active", isAll);
        btn.setAttribute("aria-pressed", String(isAll));
      });
      render();
      searchInput.focus();
    });
  }

  render();
}

/* WhatsApp Enquiry Form
   -------------------------------------------------------------------------- */
function setupEnquiryForm() {
  const form = document.getElementById("enquiry-form");
  if (!form) return;

  const nameInput = document.getElementById("enquiry-name");
  const phoneInput = document.getElementById("enquiry-phone");
  const categorySelect = document.getElementById("enquiry-category");
  const messageInput = document.getElementById("enquiry-message");

  const errorName = document.getElementById("error-name");
  const errorMessage = document.getElementById("error-message");

  const previewBox = document.getElementById("wa-preview");
  const previewText = document.getElementById("wa-preview-text");
  const directLink = document.getElementById("wa-direct-link");
  const previewClose = document.getElementById("wa-preview-close");

  function clearError(input, errorEl) {
    if (input) input.classList.remove("is-invalid");
    if (errorEl) errorEl.textContent = "";
  }

  nameInput?.addEventListener("input", () => clearError(nameInput, errorName));
  messageInput?.addEventListener("input", () => clearError(messageInput, errorMessage));

  previewClose?.addEventListener("click", () => {
    if (previewBox) previewBox.hidden = true;
    messageInput?.focus();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput?.value.trim() || "";
    const phone = phoneInput?.value.trim() || "";
    const category = categorySelect?.value || "General Enquiry";
    const message = messageInput?.value.trim() || "";

    let hasError = false;

    if (!name) {
      nameInput?.classList.add("is-invalid");
      if (errorName) errorName.textContent = "Please enter your name.";
      hasError = true;
    }

    if (!message) {
      messageInput?.classList.add("is-invalid");
      if (errorMessage) errorMessage.textContent = "Please describe the items or question.";
      hasError = true;
    }

    if (hasError) {
      if (!name) nameInput?.focus();
      else messageInput?.focus();
      return;
    }

    const lines = [
      `Hello ${SHOP_CONFIG.shopName},`,
      `Name: ${name}`,
    ];
    if (phone) lines.push(`Phone: ${phone}`);
    lines.push(`Category: ${category}`);
    lines.push(`Enquiry: ${message}`);

    const formattedMessage = lines.join("\n");
    const waUrl = buildWhatsAppUrl(formattedMessage);

    if (previewText) previewText.textContent = formattedMessage;
    if (directLink) directLink.setAttribute("href", waUrl);
    if (previewBox) previewBox.hidden = false;

    // Open WhatsApp in a new tab using a temporary anchor (no window.open / alert)
    const tempLink = document.createElement("a");
    tempLink.href = waUrl;
    tempLink.target = "_blank";
    tempLink.rel = "noopener noreferrer";
    document.body.appendChild(tempLink);
    tempLink.click();
    tempLink.remove();
  });
}

/* Boot
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  applyShopConfig();
  setupMobileMenu();
  setupCatalog();
  setupEnquiryForm();
});
