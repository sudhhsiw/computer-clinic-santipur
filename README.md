# Computer Clinic Santipur — Storefront & Diagnostic Clinic

Interactive hardware e-commerce storefront and chip-level repair booking web app for **Computer Clinic** (37 No. Chunuri Para Street, Santipur, Nadia - 741404).

## Features

- **Hardware Storefront & Live Search**: Category filtering (Processors, Motherboards, GPUs, RAM & SSD, SMPS, Cabinets, Monitors, Peripherals), price/discount sorting, and product Quick-View modal.
- **Persistent Cart & Wishlist**: Add/update/remove items (`localStorage`), store pickup vs. Nadia delivery toggle, total MRP savings calculation, and one-click formatted WhatsApp checkout.
- **Custom PC Builder**: Interactive configurator with live total calculation (including ₹500 flash build discount) and direct Cart / WhatsApp quote export.
- **Repair Clinic Booking**: Interactive device & service mode selector with automatic formatted WhatsApp ticket submission (`CC-XXXX`) and confirmation card.
- **Animations & Micro-Interactions**: Animated hero scanline & floating tech icons, 3D mouse-tilt product cards, fly-to-cart feedback, scroll-triggered reveals, and toast notifications.

## Files

- `index.html` — Main layout, modals, drawers, and Tailwind configuration
- `styles.css` — Custom keyframe animations, 3D card tilt/spotlight, and transitions
- `app.js` — Product catalog, filtering, cart/wishlist state, PC builder, and WhatsApp booking logic
