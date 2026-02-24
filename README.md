# Vardhak Labs

**Premium SaaS & AI Development Studio**

Vardhak Labs is an elite digital product development studio specializing in robust SaaS platforms, AI automation systems, Chrome Extensions, and scalable web architectures. We partner with ambitious founders and startups to turn complex ideas into beautifully engineered, market-ready products.

![Vardhak Labs](assets/logo.png)

## 🏢 Business Overview

At Vardhak Labs, our focus is twofold: **Performance** and **Aesthetics**. We do not build simple templates; we engineer fully realized, enterprise-grade software solutions. Our current service offerings include:
- **MVP Kickstarter**: Rapid, reliable prototyping for early-stage market testing.
- **Growth SaaS Development**: Full-scale application architecture featuring deep integrations, subscription layers (Stripe), and modern UI frameworks.
- **Enterprise Retainers**: Dedicated engineering squads for heavy LLM automation, system scaling, and high-availability design.

We strictly operate under professional MSAs and SOWs, and maintain a rigorous code-ownership policy wherein clients receive full IP upon final delivery.

## 🛠️ Technology Stack & Architecture

This repository represents the frontend marketing infrastructure for Vardhak Labs. It is designed to be exceptionally lightweight, performant, and completely independent of heavy frameworks to ensure zero-latency initial page loads.

### Core Technologies
- **HTML5**: Fully semantic markup for accessibility and advanced technical SEO.
- **Vanilla CSS3**: No Tailwind or external frameworks. All styling is 100% custom-written using sophisticated CSS Custom Properties (Variables), advanced pseudo-elements, Intersection Observers, and hardware-accelerated `@keyframes`.
- **Vanilla JavaScript**: Lightweight scroll observation and performance-optimized DOM manipulation. No heavy JS libraries.

### Design System & UI
The UI is built on a "Premium Digital" aesthetic:
- **Typography**: [Inter](https://fonts.google.com/specimen/Inter) by Google Fonts (Weights: 300 to 800).
- **Color Palette**: Highly curated deep navies (`#0B1120`), clean slate grays, and striking, glowing cyans (`#00A4CC` to `#00F0FF`) to represent cutting-edge tech.
- **Structure**: The entire application is framed within a cohesive `32px` border-radius "app card" layout, making the site feel like a premium native desktop application rather than a standard webpage.

## 📁 Project Structure

The project has been scaled from a single-page landing site into a production-ready multi-page architecture with fully isolated styling.

```text
Vardhak Labs/
│
├── index.html              # Core landing page (Hero, Services, Portfolio, TRust, Form)
├── pricing.html            # 100% isolated premium Pricing tiers rendering
├── privacy-policy.html     # Legal: Cookie usage, data handling, and GDPR guidelines
├── terms.html              # Legal: MSAs, limitation of liability, governing law
├── refund-policy.html      # Legal: Milestone/SOW non-refundable clauses
├── licensing.html          # Legal: Code ownership and open-source boilerplates
│
├── assets/                 # Centralized media directory
│   └── logo.png            # Main studio logo
│
├── css/                    # Custom Stylesheets
│   ├── styles.css          # Global theme, index styling, and global components
│   └── pricing.css         # 100% scoped & isolated CSS exclusively for pricing.html
│
└── js/                     
    └── script.js           # IntersectionObserver for global 'reveal-up' animations
```

## 🚀 Key Features & Implementation Details

1. **Performant Scroll Animations**: Elements fade and float upward sequentially using the IntersectionObserver API, guaranteeing they only render when visible in the viewport.
2. **Dynamic Data Counters**: The Trust Section utilizes a custom JavaScript timing function to count numbers (e.g., `0` to `99.9%`) rapidly upon being scrolled into view.
3. **CSS Isolation (Pricing Model)**: The `pricing.html` architecture utilizes strictly prefixed classes (`.p-card`, `.p-btn`) and loads *only* `pricing.css`. This absolute decoupling means visual iteration on the landing page can never negatively affect the highly sensitive pricing models.
4. **Interactive 16:9 Portfolio Mockup**: The portfolio section features a custom-built, macOS-style browser window iframe, allowing users to select and dynamically load external project URLs seamlessly within the page.

## ⚖️ Legal & Compliance

All legal pages (`privacy-policy.html`, `terms.html`, `refund-policy.html`, `licensing.html`) are hyperlinked globally across the bottom footer of every page, ensuring strict compliance across all routes of the site. 

---

*This document was generated for the internal reference and GitHub documentation of Vardhak Labs.*
