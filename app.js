(() => {
  "use strict";

  const CLINIC_PHONE = "917865887150";
  const STORAGE_KEYS = {
    cart: "cc_santipur_cart_v1",
    wishlist: "cc_santipur_wishlist_v1",
    fulfillment: "cc_santipur_fulfillment_v1"
  };

  /** @type {Array<Object>} */
  const PRODUCTS = [
    {
      id: "i5-12400f",
      name: "Intel Core i5-12400F 6-Core LGA1700 Processor",
      brandLabel: "Intel Desktop CPU",
      category: "processors",
      specs: "Up to 4.4 GHz Max Boost | 18MB Cache | Without Integrated GPU",
      price: 11299,
      mrp: 14500,
      icon: "memory",
      accent: "primary",
      badges: [
        { text: "SAVE ₹3,200", cls: "bg-error text-on-error" },
        { text: "BEST VALUE", cls: "bg-primary/10 text-primary" }
      ],
      stockText: "In Stock (Santipur)",
      stockPulse: true,
      featured: true,
      warranty: "3 Years Intel Official India Warranty",
      highlights: ["6 Performance Cores / 12 Threads", "Supports DDR4 & DDR5 Platforms", "Includes Intel Laminar RM1 Cooler"]
    },
    {
      id: "rtx-4060-eagle",
      name: "Gigabyte GeForce RTX 4060 EAGLE OC 8GB GDDR6",
      brandLabel: "GeForce RTX 40 Series",
      category: "gpus",
      specs: "WINDFORCE 3X Cooling | RGB Fusion | Ray Tracing & DLSS 3 Support",
      price: 28499,
      mrp: 33999,
      icon: "videogame_asset",
      accent: "secondary",
      badges: [{ text: "POPULAR RIG", cls: "bg-secondary-container text-white" }],
      stockText: "3 Units Left",
      stockPulse: false,
      featured: true,
      warranty: "3 Years Gigabyte India Warranty",
      highlights: ["8GB GDDR6 128-bit Memory", "DLSS 3 Frame Generation", "WINDFORCE Triple Fan Cooling"]
    },
    {
      id: "crucial-p3-1tb",
      name: "Crucial P3 1TB PCIe 3.0 3D NAND NVMe M.2 SSD",
      brandLabel: "Fast NVMe SSD",
      category: "storage-ram",
      specs: "Read Speeds Up to 3500MB/s | 5-Year Santipur Computer Clinic Warranty",
      price: 5200,
      mrp: 7490,
      icon: "storage",
      accent: "primary",
      badges: [{ text: "TOP GAMING", cls: "bg-primary text-on-primary" }],
      stockText: "In Stock",
      stockPulse: false,
      featured: true,
      warranty: "5 Years Limited Warranty + Free Store OS Migration",
      highlights: ["3500MB/s Sequential Read", "M.2 2280 Form Factor", "Free Cloning at Santipur Store"]
    },
    {
      id: "predator-v2-rig",
      name: 'Computer Clinic "Predator V2" Core i5 + RTX 4060 Rig',
      brandLabel: "Clinic Built Rig",
      category: "prebuilts",
      specs: "16GB DDR4 RGB RAM | 1TB Gen4 NVMe | 650W Bronze PSU | Tempered Glass",
      price: 57999,
      mrp: 68000,
      icon: "desktop_windows",
      accent: "secondary",
      badges: [{ text: "READY TO PLAY", cls: "bg-secondary text-white" }],
      stockText: "Built & Tested",
      stockPulse: true,
      featured: true,
      warranty: "3 Years Component & Local Clinic Assembly Support",
      highlights: ["24-Hour Stress Tested in Santipur Lab", "Custom Thermal Paste Tuning", "Ready for 1080p/1440p Ultra Gaming"]
    },
    {
      id: "ryzen-5-5600x",
      name: "AMD Ryzen 5 5600X Desktop Processor",
      brandLabel: "AMD AM4 Processor",
      category: "processors",
      specs: "6-Core, 12-Thread 4.6GHz Boost | 35MB Cache | Wraith Stealth Cooler",
      price: 13499,
      mrp: 16990,
      icon: "memory",
      accent: "primary",
      badges: [{ text: "GAMER PICK", cls: "bg-primary/10 text-primary" }],
      stockText: "In Stock",
      stockPulse: false,
      featured: true,
      warranty: "3 Years AMD India Warranty",
      highlights: ["6 Cores / 12 Threads", "PCIe 4.0 Ready", "High Single-Core Esports Performance"]
    },
    {
      id: "corsair-16gb-ddr4",
      name: "Corsair Vengeance LPX 16GB (1x16GB) DDR4",
      brandLabel: "DDR4 Desktop Memory",
      category: "storage-ram",
      specs: "DDR4 3200MHz C16 Black | Anodized Aluminum Heatspreader",
      price: 3450,
      mrp: 4200,
      icon: "dns",
      accent: "secondary",
      badges: [],
      stockText: "In Stock",
      stockPulse: false,
      featured: true,
      warranty: "Limited Lifetime Warranty",
      highlights: ["XMP 2.0 One-Click Overclock", "Low-Profile Clearance", "Intel & AMD Ryzen Tested"]
    },
    {
      id: "ant-mk1000-kbd",
      name: "Ant Esports MK1000 RGB Mechanical Keyboard",
      brandLabel: "Mechanical Keyboard",
      category: "peripherals",
      specs: "Outemu Blue Clicky Switches | Tenkeyless Compact | 18 RGB Modes",
      price: 1899,
      mrp: 2999,
      icon: "keyboard",
      accent: "primary",
      badges: [{ text: "37% OFF", cls: "bg-error text-on-error" }],
      stockText: "Demo at Store",
      stockPulse: false,
      featured: true,
      warranty: "1 Year Brand Warranty",
      highlights: ["Tactile Mechanical Switches", "Double-Shot Keycaps", "Try Live Demo at Chunuri Para Store"]
    },
    {
      id: "deepcool-pk550d",
      name: "Deepcool PK550D 550W 80+ Bronze SMPS",
      brandLabel: "Certified SMPS",
      category: "power",
      specs: "80 Plus Bronze Power Supply | DC-to-DC Circuit | Flat Black Cables",
      price: 3299,
      mrp: 4199,
      icon: "power",
      accent: "secondary",
      badges: [],
      stockText: "In Stock",
      stockPulse: false,
      featured: true,
      warranty: "5 Years Deepcool India Warranty",
      highlights: ["85%+ Typical Efficiency", "120mm Silent Hypro Bearing Fan", "Full Surge & Short-Circuit Protection"]
    },
    {
      id: "msi-b760m-bomber",
      name: "MSI B760M Bomber WiFi DDR4/DDR5 Motherboard",
      brandLabel: "LGA1700 Motherboard",
      category: "motherboards",
      specs: "Supports 12th/13th/14th Gen Intel | Built-in Wi-Fi 6E & 2.5G LAN",
      price: 11899,
      mrp: 14500,
      icon: "developer_board",
      accent: "primary",
      badges: [{ text: "WIFI 6E", cls: "bg-primary/10 text-primary" }],
      stockText: "In Stock",
      stockPulse: false,
      featured: false,
      warranty: "3 Years MSI India Warranty",
      highlights: ["PCIe 4.0 M.2 Shield Frozr", "Core Boost Digital VRM", "Free BIOS Update at Clinic"]
    },
    {
      id: "msi-b550m-pro",
      name: "MSI B550M PRO-VDH WiFi AM4 Motherboard",
      brandLabel: "AMD AM4 Motherboard",
      category: "motherboards",
      specs: "Supports Ryzen 5000 Series | Dual M.2 Slots | Wi-Fi & Bluetooth",
      price: 9799,
      mrp: 12200,
      icon: "developer_board",
      accent: "secondary",
      badges: [],
      stockText: "In Stock",
      stockPulse: false,
      featured: false,
      warranty: "3 Years MSI India Warranty",
      highlights: ["Flash BIOS Button", "4x DDR4 Boost Slots", "Heavy VRM Heatsink"]
    },
    {
      id: "lg-ultragear-24",
      name: 'LG UltraGear 24GN65R 24" 144Hz IPS Gaming Monitor',
      brandLabel: "144Hz IPS Monitor",
      category: "monitors",
      specs: "1920x1080 FHD | 1ms GtG | AMD FreeSync Premium | Height Adjustable",
      price: 13299,
      mrp: 17500,
      icon: "desktop_mac",
      accent: "primary",
      badges: [{ text: "144HZ IPS", cls: "bg-primary text-on-primary" }],
      stockText: "In Stock (Santipur)",
      stockPulse: true,
      featured: false,
      warranty: "3 Years LG Onsite Warranty",
      highlights: ["Zero Dead-Pixel Store Check", "HDR10 & sRGB 99%", "Ergonomic Tilt & Pivot Stand"]
    },
    {
      id: "logitech-g102",
      name: "Logitech G102 Lightsync RGB Gaming Mouse",
      brandLabel: "Gaming Mouse",
      category: "peripherals",
      specs: "8000 DPI Gaming Grade Sensor | 6 Programmable Buttons | Classic Shape",
      price: 1495,
      mrp: 1995,
      icon: "mouse",
      accent: "secondary",
      badges: [{ text: "BESTSELLER", cls: "bg-secondary-container text-white" }],
      stockText: "In Stock",
      stockPulse: false,
      featured: false,
      warranty: "2 Years Logitech Warranty",
      highlights: ["LIGHTSYNC 16.8M RGB", "Mechanical Button Tensioning", "Lightweight 85g Design"]
    },
    {
      id: "ant-ice112-case",
      name: "Ant Esports ICE-112 Mid-Tower ARGB Cabinet",
      brandLabel: "ARGB Mesh Cabinet",
      category: "power",
      specs: "3x Pre-installed ARGB Front Fans | Tempered Glass Side Panel",
      price: 3399,
      mrp: 4599,
      icon: "door_sliding",
      accent: "primary",
      badges: [],
      stockText: "In Stock",
      stockPulse: false,
      featured: false,
      warranty: "1 Year Warranty",
      highlights: ["High-Airflow Mesh Front", "Supports ATX / mATX Boards", "Top Magnetic Dust Filter"]
    },
    {
      id: "clinic-starter-rig",
      name: 'Computer Clinic "Starter Pro" Ryzen 5 + 16GB PC',
      brandLabel: "Clinic Built Rig",
      category: "prebuilts",
      specs: "Ryzen 5 5600G | 16GB DDR4 | 500GB NVMe SSD | 450W PSU | ARGB Case",
      price: 44999,
      mrp: 52500,
      icon: "desktop_windows",
      accent: "primary",
      badges: [{ text: "HOT DEAL", cls: "bg-error text-on-error" }],
      stockText: "Ready in 2 Hrs",
      stockPulse: true,
      featured: false,
      warranty: "3 Years Clinic Assembly & Part Warranty",
      highlights: ["Ideal for Office, Coding & Esports", "Upgradable with RTX GPU Anytime", "Includes Free Thermal Setup"]
    }
  ];

  const BUILDER_SLOTS = [
    {
      key: "cpu",
      label: "Processor (CPU)",
      options: [
        { id: "i5-12400f", label: "Intel Core i5-12400F (6C/12T)", price: 11299 },
        { id: "ryzen-5-5600x", label: "AMD Ryzen 5 5600X (6C/12T)", price: 13499 }
      ]
    },
    {
      key: "mobo",
      label: "Motherboard",
      options: [
        { id: "msi-b760m-bomber", label: "MSI B760M Bomber WiFi (Intel)", price: 11899 },
        { id: "msi-b550m-pro", label: "MSI B550M PRO-VDH WiFi (AMD)", price: 9799 }
      ]
    },
    {
      key: "gpu",
      label: "Graphics Card (GPU)",
      options: [
        { id: "rtx-4060-eagle", label: "Gigabyte RTX 4060 EAGLE OC 8GB", price: 28499 },
        { id: "igpu-none", label: "No Dedicated GPU (Add Later)", price: 0 }
      ]
    },
    {
      key: "ram",
      label: "Memory (RAM)",
      options: [
        { id: "corsair-16gb-ddr4", label: "Corsair Vengeance LPX 16GB DDR4 3200MHz", price: 3450 }
      ]
    },
    {
      key: "ssd",
      label: "Storage (NVMe SSD)",
      options: [
        { id: "crucial-p3-1tb", label: "Crucial P3 1TB PCIe NVMe M.2 SSD", price: 5200 }
      ]
    },
    {
      key: "psu",
      label: "Power Supply (SMPS)",
      options: [
        { id: "deepcool-pk550d", label: "Deepcool PK550D 550W 80+ Bronze", price: 3299 }
      ]
    },
    {
      key: "case",
      label: "Cabinet",
      options: [
        { id: "ant-ice112-case", label: "Ant Esports ICE-112 Mid-Tower ARGB", price: 3399 }
      ]
    }
  ];

  const CATEGORY_GROUPS = {
    components: ["processors", "motherboards", "gpus", "storage-ram", "power"]
  };

  const CATEGORY_LABELS = {
    all: "All Best Deals",
    processors: "Processors",
    gpus: "Graphics Cards",
    "storage-ram": "Storage & RAM",
    prebuilts: "Prebuilt PCs",
    peripherals: "Peripherals",
    motherboards: "Motherboards",
    power: "Power & Cabinets",
    monitors: "Monitors",
    components: "All PC Components"
  };

  const state = {
    cart: loadJSON(STORAGE_KEYS.cart, []),
    wishlist: loadJSON(STORAGE_KEYS.wishlist, []),
    fulfillment: localStorage.getItem(STORAGE_KEYS.fulfillment) || "Store Pickup (Santipur)",
    activeFilter: "all",
    searchQuery: "",
    sortBy: "featured",
    showFullCatalog: false,
    selectedDevice: "Laptop",
    selectedVisit: "Clinic Walk-in",
    builderSelection: {
      cpu: "i5-12400f",
      mobo: "msi-b760m-bomber",
      gpu: "rtx-4060-eagle",
      ram: "corsair-16gb-ddr4",
      ssd: "crucial-p3-1tb",
      psu: "deepcool-pk550d",
      case: "ant-ice112-case"
    }
  };

  // ---------- Utilities ----------
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart));
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(state.wishlist));
      localStorage.setItem(STORAGE_KEYS.fulfillment, state.fulfillment);
    } catch {
      // Ignore storage quota issues in private browsing
    }
  }

  function formatINR(num) {
    return "₹" + Number(num || 0).toLocaleString("en-IN");
  }

  function buildWhatsAppUrl(text) {
    return `https://wa.me/${CLINIC_PHONE}?text=${encodeURIComponent(text)}`;
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function pulseElement(el) {
    if (!el) return;
    el.classList.remove("animate-pop");
    void el.offsetWidth;
    el.classList.add("animate-pop");
  }

  // ---------- Toast Notifications ----------
  function showToast(message, tone = "primary") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const iconMap = {
      primary: { icon: "check_circle", cls: "bg-inverse-surface text-white border-primary-container/40" },
      error: { icon: "favorite", cls: "bg-inverse-surface text-white border-error/40" },
      warning: { icon: "info", cls: "bg-secondary text-white border-secondary-fixed/40" }
    };
    const cfg = iconMap[tone] || iconMap.primary;

    const toast = document.createElement("div");
    toast.className = `toast-item pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-xl border text-body-sm font-semibold ${cfg.cls}`;
    toast.innerHTML = `
      <span class="material-symbols-outlined text-[20px] shrink-0">${cfg.icon}</span>
      <span class="flex-1">${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("is-leaving");
      setTimeout(() => toast.remove(), 260);
    }, 2600);
  }

  // ---------- Overlay Managers (Drawers & Modals) ----------
  function openOverlay(id, type) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("hidden");
    if (type === "modal") el.classList.add("flex");
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      el.classList.add(type === "drawer" ? "drawer-open" : "modal-open");
    });
  }

  function closeOverlay(id, type) {
    const el = document.getElementById(id);
    if (!el || el.classList.contains("hidden")) return;
    el.classList.remove(type === "drawer" ? "drawer-open" : "modal-open");
    el.setAttribute("aria-hidden", "true");
    setTimeout(() => {
      el.classList.add("hidden");
      if (type === "modal") el.classList.remove("flex");
      const anyOpen = document.querySelector(".drawer-open, .modal-open");
      if (!anyOpen) document.body.style.overflow = "";
    }, 280);
  }

  // ---------- Product Rendering & Filtering ----------
  function getFilteredProducts() {
    const q = state.searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((item) => {
      let catMatch = true;
      if (state.activeFilter !== "all") {
        const group = CATEGORY_GROUPS[state.activeFilter];
        catMatch = group ? group.includes(item.category) : item.category === state.activeFilter;
      } else if (!q && !state.showFullCatalog) {
        catMatch = item.featured;
      }

      const queryMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.brandLabel.toLowerCase().includes(q) ||
        item.specs.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);

      return catMatch && queryMatch;
    });

    if (state.sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sortBy === "discount") {
      list = [...list].sort((a, b) => (b.mrp - b.price) - (a.mrp - a.price));
    }
    return list;
  }

  function renderProducts() {
    const grid = document.getElementById("product-grid");
    const emptyState = document.getElementById("product-empty-state");
    const summaryBadge = document.getElementById("active-filter-summary");
    const viewAllLabel = document.getElementById("view-all-label");
    if (!grid) return;

    const items = getFilteredProducts();
    if (viewAllLabel) {
      viewAllLabel.textContent = state.showFullCatalog
        ? `Showing All ${PRODUCTS.length} Items`
        : `View All ${PRODUCTS.length} Products`;
    }

    if (summaryBadge) {
      if (state.activeFilter !== "all" || state.searchQuery.trim() || state.showFullCatalog) {
        const label = CATEGORY_LABELS[state.activeFilter] || "Filtered";
        const qSuffix = state.searchQuery.trim() ? ` · "${state.searchQuery.trim()}"` : "";
        summaryBadge.textContent = `${label}${qSuffix} (${items.length})`;
        summaryBadge.classList.remove("hidden");
      } else {
        summaryBadge.classList.add("hidden");
      }
    }

    if (items.length === 0) {
      grid.innerHTML = "";
      emptyState?.classList.remove("hidden");
      return;
    }

    emptyState?.classList.add("hidden");
    grid.innerHTML = items
      .map((item, idx) => {
        const isFav = state.wishlist.includes(item.id);
        const iconColor = item.accent === "secondary" ? "text-secondary/35" : "text-primary/35";
        const waMsg = `Hello Computer Clinic, I want to order: ${item.name} (${formatINR(item.price)})`;
        const badgesHtml = item.badges
          .map(
            (b) =>
              `<span class="${b.cls} px-2 py-0.5 rounded-md font-label-sm text-label-sm font-bold shadow-xs">${b.text}</span>`
          )
          .join("");

        return `
          <article class="product-card bg-surface-container-lowest rounded-2xl p-space-md shadow-sm flex flex-col justify-between group relative" style="--card-idx: ${idx}">
            <div class="absolute top-4 left-4 z-10 flex flex-col gap-1 pointer-events-none">
              ${badgesHtml}
            </div>

            <button type="button" data-toggle-wishlist="${item.id}" aria-label="Toggle Wishlist"
              class="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white shadow-sm flex items-center justify-center transition-all hover:scale-110 active:scale-90 ${isFav ? "text-error" : "text-outline"}">
              <span class="material-symbols-outlined text-[18px]" style="${isFav ? "font-variation-settings: 'FILL' 1;" : ""}">favorite</span>
            </button>

            <button type="button" data-quickview="${item.id}" class="w-full h-44 bg-surface-container-low rounded-xl flex items-center justify-center p-space-md relative overflow-hidden mb-space-sm cursor-pointer">
              <span class="product-icon material-symbols-outlined text-[88px] ${iconColor}">${item.icon}</span>
              <div class="absolute bottom-2 right-2 bg-surface-container-lowest/95 px-2 py-0.5 rounded-md flex items-center gap-1 font-label-sm text-label-sm text-green-700 shadow-xs">
                <span class="w-2 h-2 rounded-full bg-green-500 ${item.stockPulse ? "animate-pulse" : ""}"></span>
                ${item.stockText}
              </div>
              <span class="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-2 left-2 bg-inverse-surface/85 text-white text-[10px] font-semibold px-2 py-0.5 rounded-md">
                Quick View
              </span>
            </button>

            <div class="flex-1">
              <span class="font-label-sm text-label-sm text-outline uppercase tracking-wider">${item.brandLabel}</span>
              <h3 data-quickview="${item.id}" class="font-headline-sm text-headline-sm text-on-surface font-semibold line-clamp-2 mt-0.5 group-hover:text-primary transition-colors cursor-pointer">
                ${item.name}
              </h3>
              <p class="font-body-sm text-body-sm text-on-surface-variant mt-1 line-clamp-2">${item.specs}</p>
            </div>

            <div class="mt-space-md pt-space-sm bg-surface-container-low/60 rounded-xl p-space-sm">
              <div class="flex items-baseline justify-between gap-space-xs">
                <div class="flex items-baseline gap-space-xs">
                  <span class="font-price-display text-price-display text-on-surface">${formatINR(item.price)}</span>
                  <span class="font-body-sm text-body-sm text-outline line-through">${formatINR(item.mrp)}</span>
                </div>
                <span class="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                  ${Math.round(((item.mrp - item.price) / item.mrp) * 100)}% OFF
                </span>
              </div>
              <div class="grid grid-cols-2 gap-space-xs mt-space-sm">
                <a class="bg-surface-container-high hover:bg-[#25D366] hover:text-white text-on-surface px-space-xs py-2 rounded-lg font-label-sm text-label-sm flex items-center justify-center gap-1 transition-colors"
                  href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener">
                  <span class="material-symbols-outlined text-[16px]">chat</span> WhatsApp
                </a>
                <button type="button" data-add-cart="${item.id}"
                  class="bg-primary hover:bg-primary-container text-on-primary px-space-xs py-2 rounded-lg font-label-sm text-label-sm font-bold flex items-center justify-center gap-1 transition-all active:scale-95">
                  <span class="material-symbols-outlined text-[16px]">add_shopping_cart</span> Add
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function syncFilterUI() {
    document.querySelectorAll("#filter-bar .filter-tab").forEach((btn) => {
      const active = btn.dataset.filter === state.activeFilter;
      btn.className = active
        ? "filter-tab bg-primary text-on-primary px-space-md py-1.5 rounded-lg font-label-md text-label-md shadow-sm whitespace-nowrap transition-all"
        : "filter-tab bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high px-space-md py-1.5 rounded-lg font-label-md text-label-md whitespace-nowrap transition-all";
    });

    document.querySelectorAll(".category-card[data-category-card]").forEach((card) => {
      card.classList.toggle("is-active", card.dataset.categoryCard === state.activeFilter);
    });

    const catSelect = document.getElementById("header-category-select");
    if (catSelect && [...catSelect.options].some((o) => o.value === state.activeFilter)) {
      catSelect.value = state.activeFilter;
    } else if (catSelect && state.activeFilter === "all") {
      catSelect.value = "all";
    }
  }

  function setCatalogFilter({ category, query, expand, scroll = false }) {
    if (category !== undefined) state.activeFilter = category;
    if (query !== undefined) state.searchQuery = query;
    if (expand !== undefined) state.showFullCatalog = expand;
    syncFilterUI();
    renderProducts();
    if (scroll) {
      document.getElementById("featured-products")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // ---------- Cart & Wishlist Logic ----------
  function addToCart(productId, qty = 1) {
    const product = getProductById(productId);
    if (!product) return;
    const existing = state.cart.find((c) => c.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ id: productId, qty });
    }
    saveState();
    renderCart();
    pulseElement(document.getElementById("header-cart-icon"));
    showToast(`Added "${product.name.slice(0, 32)}..." to cart`);
  }

  function updateCartQty(productId, delta) {
    const idx = state.cart.findIndex((c) => c.id === productId);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveState();
    renderCart();
  }

  function toggleWishlist(productId) {
    const product = getProductById(productId);
    if (!product) return;
    const idx = state.wishlist.indexOf(productId);
    if (idx === -1) {
      state.wishlist.push(productId);
      showToast(`Saved "${product.name.slice(0, 28)}..." to wishlist`, "error");
    } else {
      state.wishlist.splice(idx, 1);
      showToast("Removed from saved hardware", "warning");
    }
    saveState();
    renderProducts();
    renderWishlist();
    pulseElement(document.getElementById("open-wishlist-btn"));
  }

  function renderCart() {
    const countEl = document.getElementById("header-cart-count");
    const totalEl = document.getElementById("header-cart-total");
    const badgeEl = document.getElementById("drawer-cart-badge");
    const listEl = document.getElementById("cart-items-list");
    const footerEl = document.getElementById("cart-footer");
    const subtotalEl = document.getElementById("cart-subtotal");
    const savingsEl = document.getElementById("cart-total-savings");
    const waCheckout = document.getElementById("cart-whatsapp-checkout");

    let totalItems = 0;
    let subtotal = 0;
    let savings = 0;
    const lines = [];

    const validCart = [];
    for (const entry of state.cart) {
      const p = getProductById(entry.id);
      if (!p) continue;
      validCart.push(entry);
      totalItems += entry.qty;
      subtotal += p.price * entry.qty;
      savings += Math.max(0, p.mrp - p.price) * entry.qty;
      lines.push(`• ${p.name} x${entry.qty} = ${formatINR(p.price * entry.qty)}`);
    }
    state.cart = validCart;

    if (countEl) countEl.textContent = `Cart (${totalItems})`;
    if (totalEl) totalEl.textContent = formatINR(subtotal);
    if (badgeEl) badgeEl.textContent = String(totalItems);
    if (subtotalEl) subtotalEl.textContent = formatINR(subtotal);
    if (savingsEl) savingsEl.textContent = formatINR(savings);

    if (waCheckout) {
      const waText =
        `Hello Computer Clinic Santipur!\nI want to order:\n${lines.join("\n")}\n\n` +
        `Fulfillment: ${state.fulfillment}\nTotal Payable: ${formatINR(subtotal)} (Saved ${formatINR(savings)})`;
      waCheckout.href = buildWhatsAppUrl(waText);
    }

    if (!listEl || !footerEl) return;
    if (state.cart.length === 0) {
      footerEl.classList.add("hidden");
      listEl.innerHTML = `
        <div class="flex-1 flex flex-col items-center justify-center text-center py-12 px-4">
          <div class="w-16 h-16 rounded-2xl bg-surface-container-low text-primary/40 flex items-center justify-center mb-3">
            <span class="material-symbols-outlined text-[36px]">shopping_cart</span>
          </div>
          <h4 class="font-headline-sm font-bold text-on-surface">Your cart is empty</h4>
          <p class="font-body-sm text-outline mt-1">Explore GPUs, CPUs, NVMe SSDs, or build your custom PC rig.</p>
          <button type="button" data-close-drawer="cart-drawer" class="mt-4 bg-primary text-white px-4 py-2 rounded-xl font-label-md hover:bg-primary-container transition-colors">
            Browse Hardware
          </button>
        </div>
      `;
      return;
    }

    footerEl.classList.remove("hidden");
    listEl.innerHTML = state.cart
      .map((entry) => {
        const p = getProductById(entry.id);
        return `
          <div class="bg-surface-container-low/70 rounded-xl p-3 border border-outline-variant/25 flex items-center gap-3">
            <div class="w-14 h-14 rounded-lg bg-white flex items-center justify-center shrink-0 text-primary/60">
              <span class="material-symbols-outlined text-[28px]">${p.icon}</span>
            </div>
            <div class="flex-1 min-w-0">
              <h5 class="font-label-md text-on-surface font-semibold truncate">${p.name}</h5>
              <span class="font-body-sm text-primary font-bold">${formatINR(p.price)}</span>
              <span class="font-body-sm text-outline line-through ml-1">${formatINR(p.mrp)}</span>
            </div>
            <div class="flex items-center gap-1 bg-white rounded-lg border border-outline-variant/40 px-1 py-0.5">
              <button type="button" data-cart-delta="${p.id}:-1" class="w-6 h-6 flex items-center justify-center rounded hover:bg-surface-container-low text-on-surface font-bold">-</button>
              <span class="w-5 text-center font-label-md font-bold">${entry.qty}</span>
              <button type="button" data-cart-delta="${p.id}:1" class="w-6 h-6 flex items-center justify-center rounded hover:bg-surface-container-low text-on-surface font-bold">+</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderWishlist() {
    const badge = document.getElementById("wishlist-count-badge");
    const listEl = document.getElementById("wishlist-items-list");
    const count = state.wishlist.length;

    if (badge) {
      badge.textContent = String(count);
      badge.classList.toggle("hidden", count === 0);
      badge.classList.toggle("flex", count > 0);
    }
    if (!listEl) return;

    if (count === 0) {
      listEl.innerHTML = `
        <div class="flex-1 flex flex-col items-center justify-center text-center py-12 px-4">
          <div class="w-16 h-16 rounded-2xl bg-error/10 text-error/50 flex items-center justify-center mb-3">
            <span class="material-symbols-outlined text-[36px]">favorite</span>
          </div>
          <h4 class="font-headline-sm font-bold text-on-surface">No saved hardware yet</h4>
          <p class="font-body-sm text-outline mt-1">Tap the heart icon on any product to compare or buy later.</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = state.wishlist
      .map((id) => {
        const p = getProductById(id);
        if (!p) return "";
        return `
          <div class="bg-surface-container-low/70 rounded-xl p-3 border border-outline-variant/25 flex items-center gap-3">
            <div class="w-12 h-12 rounded-lg bg-white flex items-center justify-center shrink-0 text-primary/60">
              <span class="material-symbols-outlined text-[24px]">${p.icon}</span>
            </div>
            <div class="flex-1 min-w-0">
              <h5 class="font-label-md text-on-surface font-semibold truncate">${p.name}</h5>
              <span class="font-body-sm text-primary font-bold">${formatINR(p.price)}</span>
            </div>
            <div class="flex items-center gap-1">
              <button type="button" data-move-to-cart="${p.id}" class="bg-primary text-white px-2.5 py-1.5 rounded-lg text-label-sm font-bold hover:bg-primary-container transition-colors">Add</button>
              <button type="button" data-toggle-wishlist="${p.id}" class="p-1.5 text-outline hover:text-error transition-colors" aria-label="Remove">
                <span class="material-symbols-outlined text-[18px]">delete</span>
              </button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // ---------- Quick View Modal ----------
  function openQuickView(productId) {
    const p = getProductById(productId);
    const container = document.getElementById("quickview-content");
    if (!p || !container) return;

    const highlights = (p.highlights || [])
      .map((h) => `<li class="flex items-center gap-2 text-body-sm text-on-surface-variant"><span class="material-symbols-outlined text-[16px] text-emerald-600">check_circle</span>${h}</li>`)
      .join("");

    container.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div class="md:col-span-5 bg-surface-container-low rounded-2xl h-56 flex flex-col items-center justify-center relative">
          <span class="material-symbols-outlined text-[104px] ${p.accent === "secondary" ? "text-secondary/45" : "text-primary/45"}">${p.icon}</span>
          <span class="mt-2 bg-white px-2.5 py-0.5 rounded-full text-label-sm font-bold text-emerald-700 shadow-xs">${p.stockText}</span>
        </div>
        <div class="md:col-span-7 flex flex-col gap-3">
          <span class="font-label-sm uppercase tracking-wider text-secondary font-bold">${p.brandLabel}</span>
          <h3 class="font-headline-lg font-bold text-on-surface leading-snug">${p.name}</h3>
          <p class="font-body-sm text-on-surface-variant">${p.specs}</p>
          <ul class="flex flex-col gap-1.5 bg-surface-container-low/70 p-3 rounded-xl">${highlights}</ul>
          <div class="flex items-center gap-2 text-body-sm text-primary font-semibold">
            <span class="material-symbols-outlined text-[18px]">verified_user</span> ${p.warranty}
          </div>
          <div class="flex items-baseline gap-3 pt-1">
            <span class="font-headline-xl font-extrabold text-on-surface">${formatINR(p.price)}</span>
            <span class="font-body-md text-outline line-through">${formatINR(p.mrp)}</span>
            <span class="text-label-sm font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">Save ${formatINR(p.mrp - p.price)}</span>
          </div>
          <div class="grid grid-cols-2 gap-2 pt-2">
            <button type="button" data-add-cart="${p.id}" class="btn-shine bg-primary hover:bg-primary-container text-white py-2.5 rounded-xl font-label-md font-bold flex items-center justify-center gap-1.5 transition-all">
              <span class="material-symbols-outlined text-[18px]">add_shopping_cart</span> Add to Cart
            </button>
            <a href="${buildWhatsAppUrl(`Hi Computer Clinic, please confirm stock & best Santipur store price for ${p.name} (${formatINR(p.price)}).`)}" target="_blank" rel="noopener"
              class="bg-[#25D366] hover:bg-[#1ebe5d] text-white py-2.5 rounded-xl font-label-md font-bold flex items-center justify-center gap-1.5 transition-all">
              <span class="material-symbols-outlined text-[18px]">chat</span> Buy on WhatsApp
            </a>
          </div>
        </div>
      </div>
    `;
    openOverlay("quickview-modal", "modal");
  }

  // ---------- Custom PC Builder ----------
  function renderPCBuilder() {
    const body = document.getElementById("pc-builder-body");
    const totalEl = document.getElementById("pc-builder-total");
    const waLink = document.getElementById("pc-builder-wa");
    if (!body) return;

    let rawTotal = 0;
    const summaryLines = [];

    body.innerHTML = BUILDER_SLOTS.map((slot) => {
      const selectedId = state.builderSelection[slot.key];
      const selectedOpt = slot.options.find((o) => o.id === selectedId) || slot.options[0];
      rawTotal += selectedOpt.price;
      if (selectedOpt.price > 0) summaryLines.push(`• ${slot.label}: ${selectedOpt.label} (${formatINR(selectedOpt.price)})`);

      const optsHtml = slot.options
        .map((o) => `<option value="${o.id}" ${o.id === selectedOpt.id ? "selected" : ""}>${o.label} — ${o.price === 0 ? "₹0" : formatINR(o.price)}</option>`)
        .join("");

      return `
        <div class="bg-surface-container-low/70 rounded-xl p-3 border border-outline-variant/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label class="font-label-md text-on-surface font-bold min-w-[160px]">${slot.label}</label>
          <select data-builder-slot="${slot.key}" class="flex-1 bg-white border border-outline-variant/40 rounded-lg px-3 py-2 font-body-sm text-on-surface focus:outline-none focus:border-primary">
            ${optsHtml}
          </select>
        </div>
      `;
    }).join("");

    const discount = 500;
    const finalTotal = Math.max(0, rawTotal - discount);
    if (totalEl) totalEl.textContent = formatINR(finalTotal);
    if (waLink) {
      waLink.href = buildWhatsAppUrl(
        `Hello Computer Clinic Santipur! I configured this Custom PC Build:\n${summaryLines.join("\n")}\n\nFlash Build Discount: -₹500\nEstimated Total: ${formatINR(finalTotal)}`
      );
    }
  }

  // ---------- Fly-to-Cart & 3D Card Tilt Helpers ----------
  function animateFlyToCart(sourceEl) {
    const cartIcon = document.getElementById("header-cart-icon");
    if (!sourceEl || !cartIcon) return;
    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = cartIcon.getBoundingClientRect();

    const dot = document.createElement("div");
    dot.className = "fly-cart-dot";
    dot.textContent = "+1";
    dot.style.left = `${srcRect.left + srcRect.width / 2 - 12}px`;
    dot.style.top = `${srcRect.top + srcRect.height / 2 - 12}px`;
    dot.style.setProperty("--tx", `${dstRect.left - srcRect.left}px`);
    dot.style.setProperty("--ty", `${dstRect.top - srcRect.top}px`);
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 650);
  }

  function initCardTilt() {
    const grid = document.getElementById("product-grid");
    if (!grid || window.matchMedia("(pointer: coarse)").matches) return;

    grid.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".product-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = (((y / rect.height) - 0.5) * -6).toFixed(2);
      const ry = (((x / rect.width) - 0.5) * 6).toFixed(2);
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      card.style.setProperty("--rx", `${rx}deg`);
      card.style.setProperty("--ry", `${ry}deg`);
    });

    grid.addEventListener("mouseout", (e) => {
      const card = e.target.closest(".product-card");
      if (card && !card.contains(e.relatedTarget)) {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      }
    });
  }

  // ---------- Repair Booking Logic ----------
  function syncQuickBookingWaLink() {
    const waLink = document.getElementById("booking-wa-link");
    const issue = document.getElementById("booking-issue")?.value || "Diagnostic Check";
    if (!waLink) return;
    const text = `Hi Computer Clinic Santipur, I need repair support.\nDevice: ${state.selectedDevice}\nMode: ${state.selectedVisit}\nIssue: ${issue}`;
    waLink.href = buildWhatsAppUrl(text);
  }

  function setRepairPreset({ device, issue, visit }) {
    if (device) {
      state.selectedDevice = device;
      document.querySelectorAll("#device-type-group .device-btn").forEach((btn) => {
        const active = btn.dataset.device === device;
        btn.className = active
          ? "device-btn bg-primary text-white py-2 rounded-lg font-bold transition-all shadow-sm"
          : "device-btn bg-surface-container text-on-surface-variant hover:bg-surface-container-high py-2 rounded-lg transition-all";
      });
    }
    if (visit) {
      state.selectedVisit = visit;
      document.querySelectorAll("#visit-mode-group .visit-btn").forEach((btn) => {
        const active = btn.dataset.visit === visit;
        btn.className = active
          ? "visit-btn bg-primary/10 text-primary border border-primary/30 py-1.5 rounded-lg font-semibold transition-all"
          : "visit-btn bg-surface-container text-on-surface-variant hover:bg-surface-container-high border border-transparent py-1.5 rounded-lg transition-all";
      });
    }
    if (issue) {
      const select = document.getElementById("booking-issue");
      if (select && [...select.options].some((o) => o.value === issue)) {
        select.value = issue;
      }
    }
    syncQuickBookingWaLink();
  }

  // ---------- Scroll Reveal, Progress Bar & Metric Count-Up ----------
  function initMotionObservers() {
    const progressEl = document.getElementById("scroll-progress");
    const headerEl = document.getElementById("site-header");
    const mainEl = document.getElementById("top");

    const syncHeaderOffset = () => {
      if (headerEl && mainEl) {
        mainEl.style.paddingTop = `${headerEl.offsetHeight}px`;
      }
    };
    syncHeaderOffset();
    window.addEventListener("resize", syncHeaderOffset);

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      if (progressEl) progressEl.style.width = `${pct}%`;
      if (headerEl) headerEl.classList.toggle("is-scrolled", scrollTop > 16);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const revealEls = document.querySelectorAll(".reveal-card");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el, idx) => {
        el.style.transitionDelay = `${Math.min(idx % 6, 5) * 55}ms`;
        io.observe(el);
      });
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // Count-up animation for hero metric
    document.querySelectorAll("[data-count-to]").forEach((el) => {
      const target = Number(el.dataset.countTo || 0);
      const suffix = el.dataset.countSuffix || "";
      const start = performance.now();
      const duration = 1200;
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased).toLocaleString("en-IN") + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  // ---------- Event Wiring ----------
  function bindEvents() {
    // Global click delegation
    document.addEventListener("click", (e) => {
      const addCartBtn = e.target.closest("[data-add-cart]");
      if (addCartBtn) {
        const id = addCartBtn.dataset.addCart;
        animateFlyToCart(addCartBtn);
        addToCart(id);
        const origHtml = addCartBtn.innerHTML;
        addCartBtn.innerHTML = `<span class="material-symbols-outlined text-[16px]">check</span> Added`;
        addCartBtn.classList.add("bg-emerald-600");
        setTimeout(() => {
          addCartBtn.innerHTML = origHtml;
          addCartBtn.classList.remove("bg-emerald-600");
        }, 900);
        return;
      }

      const wishBtn = e.target.closest("[data-toggle-wishlist]");
      if (wishBtn) {
        toggleWishlist(wishBtn.dataset.toggleWishlist);
        return;
      }

      const quickBtn = e.target.closest("[data-quickview]");
      if (quickBtn) {
        openQuickView(quickBtn.dataset.quickview);
        return;
      }

      const deltaBtn = e.target.closest("[data-cart-delta]");
      if (deltaBtn) {
        const [id, delta] = deltaBtn.dataset.cartDelta.split(":");
        updateCartQty(id, Number(delta));
        return;
      }

      const moveCartBtn = e.target.closest("[data-move-to-cart]");
      if (moveCartBtn) {
        addToCart(moveCartBtn.dataset.moveToCart);
        return;
      }

      const closeDrawerBtn = e.target.closest("[data-close-drawer]");
      if (closeDrawerBtn) {
        closeOverlay(closeDrawerBtn.dataset.closeDrawer, "drawer");
        return;
      }

      const closeModalBtn = e.target.closest("[data-close-modal]");
      if (closeModalBtn) {
        closeOverlay(closeModalBtn.dataset.closeModal, "modal");
        return;
      }

      const jumpBtn = e.target.closest("[data-filter-jump]");
      if (jumpBtn) {
        setCatalogFilter({ category: jumpBtn.dataset.filterJump, query: "", scroll: true });
        return;
      }

      const catCard = e.target.closest("[data-category-card]");
      if (catCard) {
        setCatalogFilter({ category: catCard.dataset.categoryCard, query: "", scroll: true });
        return;
      }

      const serviceTrigger = e.target.closest("[data-open-service]");
      if (serviceTrigger) {
        const mode = serviceTrigger.dataset.openService;
        if (mode === "home") setRepairPreset({ visit: "Doorstep Home Visit" });
        document.getElementById("service-section")?.scrollIntoView({ behavior: "smooth" });
        return;
      }

      const presetTrigger = e.target.closest("[data-preset-service]");
      if (presetTrigger) {
        setRepairPreset({
          device: presetTrigger.dataset.presetService,
          issue: presetTrigger.dataset.presetIssue,
          visit: presetTrigger.dataset.presetVisit
        });
        document.getElementById("service-section")?.scrollIntoView({ behavior: "smooth" });
        showToast("Booking form pre-filled for your selection!");
        return;
      }
    });

    // Filter bar tabs
    document.querySelectorAll("#filter-bar .filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        setCatalogFilter({ category: btn.dataset.filter });
      });
    });

    // Top Navigation Pills
    document.querySelectorAll("#main-nav [data-nav]").forEach((link) => {
      link.addEventListener("click", () => {
        document.querySelectorAll("#main-nav .nav-pill").forEach((p) => {
          p.className = "nav-pill px-space-md py-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label-md text-label-md whitespace-nowrap transition-all rounded-lg";
        });
        link.className = "nav-pill px-space-md py-1.5 whitespace-nowrap transition-all bg-primary-container text-white font-bold rounded-lg text-label-md";

        const target = link.dataset.nav;
        if (["all", "prebuilts", "components", "peripherals"].includes(target)) {
          setCatalogFilter({ category: target, query: "", expand: target !== "all" });
        } else if (target === "home-support") {
          setRepairPreset({ visit: "Doorstep Home Visit" });
        }
      });
    });

    // Search form & live input
    const searchInput = document.getElementById("header-search-input");
    const searchClear = document.getElementById("search-clear-btn");
    const catSelect = document.getElementById("header-category-select");

    searchInput?.addEventListener("input", () => {
      searchClear?.classList.toggle("hidden", !searchInput.value);
      setCatalogFilter({ query: searchInput.value, expand: true });
    });

    searchClear?.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      searchClear.classList.add("hidden");
      setCatalogFilter({ query: "" });
    });

    catSelect?.addEventListener("change", () => {
      setCatalogFilter({ category: catSelect.value, scroll: true });
    });

    document.getElementById("header-search-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      setCatalogFilter({
        category: catSelect?.value || "all",
        query: searchInput?.value || "",
        expand: true,
        scroll: true
      });
    });

    // Sort & View All & Reset
    document.getElementById("product-sort-select")?.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderProducts();
    });

    document.getElementById("view-all-products-btn")?.addEventListener("click", () => {
      setCatalogFilter({ category: "all", query: "", expand: !state.showFullCatalog, scroll: true });
    });

    document.getElementById("reset-filters-btn")?.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      searchClear?.classList.add("hidden");
      setCatalogFilter({ category: "all", query: "", expand: false });
    });

    // Cart & Wishlist & Modals triggers
    document.getElementById("open-cart-btn")?.addEventListener("click", () => openOverlay("cart-drawer", "drawer"));
    document.getElementById("open-wishlist-btn")?.addEventListener("click", () => openOverlay("wishlist-drawer", "drawer"));
    document.getElementById("cart-clear-btn")?.addEventListener("click", () => {
      state.cart = [];
      saveState();
      renderCart();
      showToast("Cart cleared", "warning");
    });

    document.querySelectorAll("#cart-fulfillment-toggle .fulfillment-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fulfillment = btn.dataset.fulfillment;
        saveState();
        document.querySelectorAll("#cart-fulfillment-toggle .fulfillment-btn").forEach((b) => {
          const active = b.dataset.fulfillment === state.fulfillment;
          b.className = active
            ? "fulfillment-btn bg-primary text-white py-2 rounded-lg font-bold transition-all"
            : "fulfillment-btn bg-surface-container text-on-surface-variant py-2 rounded-lg font-semibold transition-all";
        });
        renderCart();
      });
    });

    // PC Builder modal triggers
    ["open-pc-builder-btn", "nav-pc-builder-btn", "footer-pc-builder-btn"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", () => {
        renderPCBuilder();
        openOverlay("pc-builder-modal", "modal");
      });
    });

    document.getElementById("pc-builder-body")?.addEventListener("change", (e) => {
      const slot = e.target.dataset.builderSlot;
      if (!slot) return;
      state.builderSelection[slot] = e.target.value;
      renderPCBuilder();
    });

    document.getElementById("pc-builder-add-all")?.addEventListener("click", () => {
      let added = 0;
      Object.values(state.builderSelection).forEach((prodId) => {
        if (getProductById(prodId)) {
          const existing = state.cart.find((c) => c.id === prodId);
          if (existing) existing.qty += 1;
          else state.cart.push({ id: prodId, qty: 1 });
          added += 1;
        }
      });
      saveState();
      renderCart();
      closeOverlay("pc-builder-modal", "modal");
      openOverlay("cart-drawer", "drawer");
      showToast(`Added ${added} custom build parts to cart!`);
    });

    // WhatsApp Quick Order modal
    ["open-wa-modal-btn", "floating-wa-btn", "footer-wa-btn"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", () => openOverlay("wa-modal", "modal"));
    });

    document.getElementById("wa-quick-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const type = document.getElementById("wa-inquiry-type")?.value || "Quick Order";
      const msg = document.getElementById("wa-inquiry-msg")?.value.trim();
      if (!msg) return;
      window.open(buildWhatsAppUrl(`[${type}] ${msg}`), "_blank", "noopener");
      closeOverlay("wa-modal", "modal");
    });

    // Repair Booking interactions
    document.querySelectorAll("#device-type-group .device-btn").forEach((btn) => {
      btn.addEventListener("click", () => setRepairPreset({ device: btn.dataset.device }));
    });
    document.querySelectorAll("#visit-mode-group .visit-btn").forEach((btn) => {
      btn.addEventListener("click", () => setRepairPreset({ visit: btn.dataset.visit }));
    });
    document.getElementById("booking-issue")?.addEventListener("change", syncQuickBookingWaLink);

    const bookingForm = document.getElementById("repair-booking-form");
    const confirmationBox = document.getElementById("booking-confirmation");

    bookingForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("booking-name")?.value.trim();
      const phone = document.getElementById("booking-phone")?.value.trim();
      const issue = document.getElementById("booking-issue")?.value;
      const notes = document.getElementById("booking-notes")?.value.trim();
      const digits = (phone || "").replace(/\D/g, "");
      if (digits.length < 10) {
        showToast("Please enter a valid 10-digit mobile number", "warning");
        document.getElementById("booking-phone")?.focus();
        return;
      }

      const ticketId = `CC-${Math.floor(1000 + Math.random() * 9000)}`;
      document.getElementById("booking-ticket-id").textContent = ticketId;
      document.getElementById("booking-summary-text").textContent =
        `${name} (${phone}) — ${state.selectedDevice} | ${issue} (${state.selectedVisit}). WhatsApp chat opened to send your ticket directly to our Santipur lab.`;

      const waTicketText =
        `Repair Booking (${ticketId}) - Computer Clinic Santipur\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Device: ${state.selectedDevice}\n` +
        `Service Mode: ${state.selectedVisit}\n` +
        `Issue: ${issue}` +
        (notes ? `\nNotes / Area: ${notes}` : "");

      const waUrl = buildWhatsAppUrl(waTicketText);
      document.getElementById("booking-confirm-wa").href = waUrl;

      bookingForm.classList.add("hidden");
      confirmationBox?.classList.remove("hidden");
      window.open(waUrl, "_blank", "noopener");
      showToast(`Ticket ${ticketId} ready — opening WhatsApp!`);
    });

    document.getElementById("new-booking-btn")?.addEventListener("click", () => {
      bookingForm?.reset();
      confirmationBox?.classList.add("hidden");
      bookingForm?.classList.remove("hidden");
    });

    // Escape closes active overlays
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      ["cart-drawer", "wishlist-drawer"].forEach((id) => closeOverlay(id, "drawer"));
      ["quickview-modal", "pc-builder-modal", "wa-modal"].forEach((id) => closeOverlay(id, "modal"));
    });
  }

  // ---------- Bootstrap ----------
  document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    renderCart();
    renderWishlist();
    syncQuickBookingWaLink();
    bindEvents();
    initCardTilt();
    initMotionObservers();
  });
})();
