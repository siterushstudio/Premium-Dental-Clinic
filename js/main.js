/**
 * PearlSmile Dental Clinic — Main Application
 */
(function () {
  "use strict";

  const C = SITE_CONFIG;
  let galleryIndex = 0;
  let galleryExpanded = false;
  let modalScrollY = 0;

  function lockBodyScroll() {
    modalScrollY = window.scrollY || document.documentElement.scrollTop;
    document.body.style.top = `-${modalScrollY}px`;
    document.body.classList.add("modal-open");
  }

  function unlockBodyScroll() {
    const y = modalScrollY;
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    document.body.style.top = "";
    document.body.classList.remove("modal-open");
    window.scrollTo(0, y);
    root.style.scrollBehavior = previousBehavior;
  }

  function getGalleryInitialVisible() {
    const g = C.gallery;
    if (window.matchMedia("(min-width: 1024px)").matches) {
      return g.initialVisibleCountDesktop ?? g.initialVisibleCount ?? 6;
    }
    return g.initialVisibleCountMobile ?? g.initialVisibleCount ?? 6;
  }

  function syncGalleryItems() {
    const grid = document.getElementById("gallery-grid");
    const toggle = document.getElementById("gallery-toggle");
    if (!grid) return;

    const initial = getGalleryInitialVisible();
    const items = grid.querySelectorAll(".gallery__item");

    items.forEach((item, i) => {
      const isExtra = !galleryExpanded && i >= initial;
      item.classList.toggle("gallery__item--extra", isExtra);
      item.setAttribute("aria-hidden", isExtra ? "true" : "false");
      item.tabIndex = isExtra ? -1 : 0;
    });

    grid.classList.toggle("is-expanded", galleryExpanded);

    if (toggle && !galleryExpanded) {
      toggle.textContent = C.gallery.viewMoreLabel || "View More";
      toggle.setAttribute("aria-expanded", "false");
    }
  }

  /* ── Theme Injection ───────────────────────────────────── */
  function applyTheme() {
    const { colors, fonts, borderRadius, animation } = C.theme;
    const root = document.documentElement;

    Object.entries(colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${kebabCase(key)}`, value);
    });

    root.style.setProperty("--font-display", fonts.display);
    root.style.setProperty("--font-body", fonts.body);
    root.style.setProperty("--radius-sm", borderRadius.sm);
    root.style.setProperty("--radius-md", borderRadius.md);
    root.style.setProperty("--radius-lg", borderRadius.lg);
    root.style.setProperty("--radius-xl", borderRadius.xl);
    root.style.setProperty("--radius-full", borderRadius.full);
    root.style.setProperty("--duration", animation.duration);
    root.style.setProperty("--ease", animation.easing);

    if (C.theme.mode === "light") {
      document.body.classList.add("theme-light");
    }
  }

  function kebabCase(str) {
    return str.replace(/([A-Z])/g, "-$1").toLowerCase();
  }

  /* ── Utilities ─────────────────────────────────────────── */
  function el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function createImage(src, alt, className, lazy = true) {
    const img = el("img", className);
    img.src = src;
    img.alt = alt || "";
    if (lazy) img.loading = "lazy";
    img.decoding = "async";
    return img;
  }

  function sectionHeader(eyebrow, title, subtitle, align = "center") {
    return `
      <div class="section-header section-header--${align} reveal">
        ${eyebrow ? `<span class="section-eyebrow">${eyebrow}</span>` : ""}
        <h2 class="section-title">${title}</h2>
        ${subtitle ? `<p class="section-subtitle">${subtitle}</p>` : ""}
      </div>
    `;
  }

  function renderStars(rating) {
    return Array.from({ length: 5 }, (_, i) =>
      `<span class="star ${i < rating ? "star--filled" : ""}" aria-hidden="true">★</span>`
    ).join("");
  }

  /* ── Navbar ────────────────────────────────────────────── */
  function renderNavbar() {
    const logoEl = document.getElementById("navbar-logo");
    const { logo } = C.site;

    if (logo.type === "image" && logo.image) {
      logoEl.appendChild(createImage(logo.image, logo.imageAlt, "navbar__logo-img", false));
    } else {
      logoEl.innerHTML = `<span class="navbar__logo-text">${logo.text || C.site.name}</span>`;
    }

    const nav = document.getElementById("navbar-nav");
    const mobileNav = document.getElementById("navbar-mobile-nav");

    C.navbar.links.forEach((link) => {
      const a = el("a", "navbar__link", link.label);
      a.href = link.href;
      nav.appendChild(a);

      const ma = el("a", "navbar__mobile-link", link.label);
      ma.href = link.href;
      mobileNav.appendChild(ma);
    });

    const cta = document.getElementById("navbar-cta");
    cta.textContent = C.navbar.cta.label;
    cta.href = C.navbar.cta.href;
  }

  /* ── Hero ──────────────────────────────────────────────── */
  function renderHero() {
    const hero = document.getElementById("hero");
    const h = C.hero;

    hero.innerHTML = `
      <div class="hero__media">
        <picture class="hero__picture">
          <source media="(max-width: 768px)" srcset="${h.images.mobile.url}">
          <source media="(min-width: 769px)" srcset="${h.images.desktop.url}">
          <img
            class="hero__image"
            src="${h.images.mobile.url}"
            alt="${h.images.mobile.alt || h.images.desktop.alt}"
            fetchpriority="high"
            decoding="async"
          >
        </picture>
        <div class="hero__overlay"></div>
      </div>
      <div class="hero__content container">
        <div class="hero__inner">
          <span class="hero__eyebrow reveal">${h.eyebrow}</span>
          <h1 class="hero__title reveal reveal-delay-1">
            ${h.title}<br>
            <em class="hero__title-accent">${h.titleAccent}</em>
          </h1>
          <p class="hero__subtitle reveal reveal-delay-2">${h.subtitle}</p>
          <div class="hero__actions reveal reveal-delay-3">
            ${h.buttons
              .map(
                (btn) =>
                  `<a href="${btn.href}" class="btn btn--${btn.style === "secondary" ? "secondary" : "primary"} btn--lg">${btn.label}</a>`
              )
              .join("")}
          </div>
          <div class="hero__meta reveal reveal-delay-4">
            <span class="hero__location">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
              ${C.site.location}
            </span>
          </div>
        </div>
      </div>
      ${
        h.scrollIndicator
          ? `<div class="hero__scroll" aria-hidden="true"><span class="hero__scroll-line"></span><span class="hero__scroll-text">Scroll</span></div>`
          : ""
      }
    `;
  }

  /* ── Stats ─────────────────────────────────────────────── */
  function renderStats() {
    const section = document.getElementById("stats");
    const s = C.stats;

    section.innerHTML = `
      <div class="container">
        ${sectionHeader(s.eyebrow, s.title, null, "center")}
        <div class="stats__grid">
          ${s.items
            .map(
              (item, i) => {
                const numeric = item.value.replace(/[^0-9.]/g, "");
                const suffix = item.suffix || item.value.replace(/[0-9.,]/g, "");
                return `
            <div class="stats__item reveal reveal-delay-${i + 1}">
              <span class="stats__value" data-target="${numeric}" data-suffix="${suffix}">${item.value}${item.suffix && !item.value.includes(item.suffix) ? item.suffix : ""}</span>
              <span class="stats__label">${item.label}</span>
            </div>`;
              }
            )
            .join("")}
        </div>
      </div>
    `;
  }

  /* ── About ─────────────────────────────────────────────── */
  function renderAbout() {
    const section = document.getElementById("about");
    const a = C.about;

    section.innerHTML = `
      <div class="container">
        <div class="about__grid">
          <div class="about__visual reveal">
            <div class="about__image-frame">
              ${createImage(a.image.url, a.image.alt, "about__image").outerHTML}
              <div class="about__image-accent"></div>
            </div>
          </div>
          <div class="about__content">
            ${sectionHeader(a.eyebrow, a.title, null, "left")}
            <div class="about__text reveal reveal-delay-1">
              ${a.paragraphs.map((p) => `<p>${p}</p>`).join("")}
            </div>
            <ul class="about__highlights reveal reveal-delay-2">
              ${a.highlights.map((h) => `<li><span class="about__check">✓</span>${h}</li>`).join("")}
            </ul>
            <a href="${a.cta.href}" class="btn btn--primary reveal reveal-delay-3">${a.cta.label}</a>
          </div>
        </div>
      </div>
    `;
  }

  /* ── Services ──────────────────────────────────────────── */
  function renderServices() {
    const section = document.getElementById("services");
    const s = C.services;

    section.innerHTML = `
      <div class="container">
        ${sectionHeader(s.eyebrow, s.title, s.subtitle)}
        <div class="services__grid">
          ${s.items
            .map(
              (item, i) => `
            <article class="service-card reveal reveal-delay-${(i % 4) + 1}">
              <div class="service-card__image-wrap">
                ${createImage(item.image.url, item.image.alt, "service-card__image").outerHTML}
                <div class="service-card__overlay"></div>
              </div>
              <div class="service-card__body">
                <span class="service-card__icon">${item.icon}</span>
                <h3 class="service-card__title">${item.title}</h3>
                <p class="service-card__desc">${item.description}</p>
              </div>
            </article>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  /* ── Why Choose Us ─────────────────────────────────────── */
  function renderWhy() {
    const section = document.getElementById("why");
    const w = C.whyChooseUs;

    section.innerHTML = `
      <div class="container">
        <div class="why__layout">
          <div class="why__header reveal">
            ${sectionHeader(w.eyebrow, w.title, w.subtitle, "left")}
          </div>
          <div class="why__visual reveal">
            <div class="why__image-wrap">
              ${createImage(w.image.url, w.image.alt, "why__image").outerHTML}
            </div>
          </div>
          <div class="why__list">
            ${w.reasons
              .map(
                (r, i) => `
              <div class="why__item reveal reveal-delay-${i + 1}">
                <span class="why__number">${r.number}</span>
                <div>
                  <h3 class="why__item-title">${r.title}</h3>
                  <p class="why__item-desc">${r.description}</p>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  /* ── Gallery ───────────────────────────────────────────── */
  function renderGallery() {
    const section = document.getElementById("gallery");
    const g = C.gallery;
    const viewMoreLabel = g.viewMoreLabel || "View More";
    const viewLessLabel = g.viewLessLabel || "View Less";
    const desktopInitial = g.initialVisibleCountDesktop ?? g.initialVisibleCount ?? 6;
    const mobileInitial = g.initialVisibleCountMobile ?? g.initialVisibleCount ?? 6;
    const showToggle = g.items.length > Math.min(desktopInitial, mobileInitial);

    galleryExpanded = false;

    section.innerHTML = `
      <div class="container">
        ${sectionHeader(g.eyebrow, g.title, g.subtitle)}
        <div class="gallery__grid" id="gallery-grid">
          ${g.items
            .map(
              (item, i) => `
            <button
              class="gallery__item reveal reveal-delay-${(i % 3) + 1}"
              data-index="${i}"
              aria-label="View ${item.caption || item.alt}"
            >
              <div class="gallery__image-wrap">
                ${createImage(item.url, item.alt, "gallery__image").outerHTML}
              </div>
              ${item.caption ? `<span class="gallery__caption">${item.caption}</span>` : ""}
            </button>`
            )
            .join("")}
        </div>
        ${
          showToggle
            ? `
        <div class="gallery__actions reveal">
          <button
            type="button"
            class="btn btn--secondary gallery__toggle"
            id="gallery-toggle"
            aria-expanded="false"
            aria-controls="gallery-grid"
          >${viewMoreLabel}</button>
        </div>`
            : ""
        }
      </div>
    `;

    section.querySelectorAll(".gallery__item").forEach((btn) => {
      btn.addEventListener("click", () => openGalleryModal(parseInt(btn.dataset.index, 10)));
    });

    syncGalleryItems();

    if (showToggle) {
      initGalleryToggle(viewMoreLabel, viewLessLabel);
    }

    window.addEventListener("resize", () => {
      if (!galleryExpanded) syncGalleryItems();
    });
  }

  function initGalleryToggle(viewMoreLabel, viewLessLabel) {
    const grid = document.getElementById("gallery-grid");
    const toggle = document.getElementById("gallery-toggle");
    const section = document.getElementById("gallery");
    const navbar = document.getElementById("navbar");

    toggle.addEventListener("click", () => {
      galleryExpanded = !galleryExpanded;

      if (galleryExpanded) {
        grid.classList.add("is-expanded");
        toggle.textContent = viewLessLabel;
        toggle.setAttribute("aria-expanded", "true");

        grid.querySelectorAll(".gallery__item").forEach((item) => {
          item.classList.remove("gallery__item--extra");
          item.setAttribute("aria-hidden", "false");
          item.tabIndex = 0;
          item.classList.add("is-visible");
        });
        return;
      }

      syncGalleryItems();

      const offset = navbar ? navbar.offsetHeight + 16 : 16;
      const top = section.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    });
  }

  /* ── Testimonials ──────────────────────────────────────── */
  function renderTestimonials() {
    const section = document.getElementById("testimonials");
    const t = C.testimonials;

    section.innerHTML = `
      <div class="container">
        ${sectionHeader(t.eyebrow, t.title, null)}
        <div class="testimonials__viewport" id="testimonials-viewport">
        <div class="testimonials__track" id="testimonials-track">
          ${t.items
            .map(
              (item, i) => `
            <blockquote class="testimonial-card reveal reveal-delay-${i + 1}">
              <div class="testimonial-card__stars" aria-label="${item.rating} out of 5 stars">${renderStars(item.rating)}</div>
              <p class="testimonial-card__quote">"${item.quote}"</p>
              <footer class="testimonial-card__author">
                <div class="testimonial-card__avatar-wrap">
                  ${createImage(item.avatar.url, item.avatar.alt, "testimonial-card__avatar").outerHTML}
                </div>
                <div>
                  <cite class="testimonial-card__name">${item.author}</cite>
                  <span class="testimonial-card__role">${item.role}</span>
                </div>
              </footer>
            </blockquote>
          `
            )
            .join("")}
        </div>
        </div>
        <div class="testimonials__nav" id="testimonials-nav">
          <button class="testimonials__btn" id="testimonials-prev" aria-label="Previous testimonial">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <div class="testimonials__dots" id="testimonials-dots"></div>
          <button class="testimonials__btn" id="testimonials-next" aria-label="Next testimonial">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    `;

    initTestimonialCarousel();
  }

  /* ── FAQ ───────────────────────────────────────────────── */
  function renderFAQ() {
    const section = document.getElementById("faq");
    const f = C.faq;

    section.innerHTML = `
      <div class="container container--narrow">
        ${sectionHeader(f.eyebrow, f.title, f.subtitle)}
        <div class="faq__list">
          ${f.items
            .map(
              (item, i) => `
            <details class="faq__item reveal reveal-delay-${Math.min(i + 1, 4)}" ${i === 0 ? "open" : ""}>
              <summary class="faq__question">
                <span>${item.question}</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </summary>
              <div class="faq__answer">
                <p>${item.answer}</p>
              </div>
            </details>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function renderMap(mapConfig) {
    if (!mapConfig) return "";

    if (mapConfig.type === "embed" && mapConfig.embedUrl) {
      const directions = mapConfig.openInMapsUrl
        ? `<a href="${mapConfig.openInMapsUrl}" class="contact__directions" target="_blank" rel="noopener noreferrer">${mapConfig.directionsLabel || "Get Directions"}</a>`
        : "";

      return `
        <iframe
          class="contact__map contact__map--embed"
          src="${mapConfig.embedUrl}"
          title="${mapConfig.title || "Location map"}"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        ></iframe>
        ${directions}
      `;
    }

    if (mapConfig.url) {
      return createImage(mapConfig.url, mapConfig.alt || mapConfig.title, "contact__map").outerHTML;
    }

    return "";
  }

  /* ── Contact ───────────────────────────────────────────── */
  function renderContactForm() {
    const formUI = C.contactFormSection;
    const formSettings = C.contactForm;
    const legacyForm = C.contact?.form;

    if (formSettings?.enabled === false || legacyForm?.enabled === false) {
      return "";
    }

    const fields = formUI?.fields || {};
    const name = fields.name || { label: "Full Name", placeholder: "", required: true };
    const email = fields.email || { label: "Email Address", placeholder: "", required: true };
    const phone = fields.phone || { label: "Phone Number", placeholder: "", required: false };
    const message = fields.message || { label: "Your Message", placeholder: "", required: true };

    const buttonText = formUI?.buttonText || legacyForm?.submitLabel || "Send Message";
    const title = formUI?.title || "Send Us a Message";
    const description = formUI?.description || "";
    const successMessage = formUI?.successMessage || legacyForm?.successMessage || "Thank you!";
    const errorMessage = formUI?.errorMessage || "Something went wrong. Please try again.";
    const missingKeyMessage =
      formUI?.missingKeyMessage ||
      "Please add your Web3Forms Access Key in config.js under FORM SETTINGS.";

    function fieldLabel(field) {
      return `${field.label}${field.required ? " *" : ""}`;
    }

    return `
      <div class="contact__form-wrap reveal reveal-delay-2">
        <div class="contact__form-header">
          <h3 class="contact__form-title">${title}</h3>
          ${description ? `<p class="contact__form-desc">${description}</p>` : ""}
        </div>
        <form class="contact__form" id="contact-form" novalidate>
          <div class="form-group">
            <label for="name">${fieldLabel(name)}</label>
            <input type="text" id="name" name="name" placeholder="${name.placeholder || ""}" ${name.required ? "required" : ""} autocomplete="name">
          </div>
          <div class="form-group">
            <label for="email">${fieldLabel(email)}</label>
            <input type="email" id="email" name="email" placeholder="${email.placeholder || ""}" ${email.required ? "required" : ""} autocomplete="email">
          </div>
          <div class="form-group">
            <label for="phone">${fieldLabel(phone)}</label>
            <input type="tel" id="phone" name="phone" placeholder="${phone.placeholder || ""}" ${phone.required ? "required" : ""} autocomplete="tel">
          </div>
          <div class="form-group">
            <label for="message">${fieldLabel(message)}</label>
            <textarea id="message" name="message" rows="4" placeholder="${message.placeholder || ""}" ${message.required ? "required" : ""}></textarea>
          </div>
          <input type="checkbox" name="botcheck" class="contact__botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">
          <button type="submit" class="btn btn--primary btn--full" id="contact-submit">${buttonText}</button>
          <p class="contact__success" id="contact-success" hidden data-message="${successMessage}"></p>
          <p class="contact__error" id="contact-error" hidden data-message="${errorMessage}" data-missing-key="${missingKeyMessage}"></p>
        </form>
      </div>
    `;
  }

  function renderWhatsAppCard(whatsapp) {
    if (!whatsapp?.enabled || !whatsapp.phone) return "";

    const phone = whatsapp.phone.replace(/\D/g, "");
    const message = encodeURIComponent(whatsapp.defaultMessage || "");
    const url = `https://wa.me/${phone}${message ? `?text=${message}` : ""}`;

    return `
      <a
        href="${url}"
        class="contact__whatsapp reveal reveal-delay-2"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="${whatsapp.buttonText || whatsapp.label || "Message on WhatsApp"}"
      >
        <span class="contact__whatsapp-icon" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </span>
        <span class="contact__whatsapp-body">
          <strong class="contact__whatsapp-label">${whatsapp.label || "Chat on WhatsApp"}</strong>
          ${whatsapp.subtitle ? `<span class="contact__whatsapp-sub">${whatsapp.subtitle}</span>` : ""}
          <span class="contact__whatsapp-btn">${whatsapp.buttonText || "Message on WhatsApp"}</span>
        </span>
      </a>
    `;
  }

  function renderContact() {
    const section = document.getElementById("contact");
    const c = C.contact;
    const info = c.info;

    section.innerHTML = `
      <div class="container">
        <div class="contact__layout">
          <div class="contact__info reveal">
            ${sectionHeader(c.eyebrow, c.title, c.subtitle, "left")}
            <ul class="contact__details">
              <li>
                <span class="contact__icon">◎</span>
                <div>
                  <strong>Address</strong>
                  <span>${info.address}</span>
                </div>
              </li>
              <li>
                <span class="contact__icon">☎</span>
                <div>
                  <strong>Phone</strong>
                  <a href="tel:${info.phone.replace(/\s/g, "")}">${info.phone}</a>
                </div>
              </li>
              <li>
                <span class="contact__icon">✉</span>
                <div>
                  <strong>Email</strong>
                  <a href="mailto:${info.email}">${info.email}</a>
                </div>
              </li>
              <li>
                <span class="contact__icon">◷</span>
                <div>
                  <strong>Hours</strong>
                  <span>${info.hours}</span>
                </div>
              </li>
            </ul>
            ${renderWhatsAppCard(c.whatsapp)}
          </div>
          <div class="contact__visual reveal reveal-delay-1">
            <div class="contact__map-wrap">
              ${renderMap(c.map || c.mapImage)}
            </div>
            ${renderContactForm()}
          </div>
        </div>
      </div>
    `;

    const form = document.getElementById("contact-form");
    if (form) {
      form.addEventListener("submit", handleContactSubmit);
    }
  }

  function showFormFeedback(type, message) {
    const successEl = document.getElementById("contact-success");
    const errorEl = document.getElementById("contact-error");
    if (!successEl || !errorEl) return;

    successEl.hidden = true;
    errorEl.hidden = true;

    if (type === "success") {
      successEl.textContent = message;
      successEl.hidden = false;
      setTimeout(() => {
        successEl.hidden = true;
      }, 6000);
      return;
    }

    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  async function handleContactSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const formUI = C.contactFormSection || {};
    const formSettings = C.contactForm || {};
    const submitBtn = document.getElementById("contact-submit");
    const errorEl = document.getElementById("contact-error");

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (formSettings.enabled === false) {
      return;
    }

    if (!formSettings.accessKey) {
      showFormFeedback(
        "error",
        errorEl?.dataset.missingKey ||
          formUI.missingKeyMessage ||
          "Please add your Web3Forms Access Key in config.js."
      );
      return;
    }

    const originalText = formUI.buttonText || "Send Message";
    const sendingText = formUI.sendingText || "Sending...";

    submitBtn.disabled = true;
    submitBtn.textContent = sendingText;

    try {
      const formData = new FormData(form);
      formData.append("access_key", formSettings.accessKey);
      formData.append(
        "subject",
        formSettings.emailSubject || `New message from ${C.site.name}`
      );

      if (formSettings.replyToField) {
        formData.append("replyto", formData.get(formSettings.replyToField) || "");
      }

      formData.append("from_name", C.site.name);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        form.reset();
        showFormFeedback(
          "success",
          document.getElementById("contact-success")?.dataset.message ||
            formUI.successMessage ||
            "Thank you! Your message has been sent."
        );
      } else {
        showFormFeedback(
          "error",
          errorEl?.dataset.message ||
            formUI.errorMessage ||
            "Something went wrong. Please try again."
        );
      }
    } catch {
      showFormFeedback(
        "error",
        errorEl?.dataset.message ||
          formUI.errorMessage ||
          "Something went wrong. Please try again."
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  }

  /* ── Footer ────────────────────────────────────────────── */
  function renderFooter() {
    const footer = document.getElementById("footer");
    const f = C.footer;

    const socialIcons = {
      instagram: `<svg class="footer__social-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
      facebook: `<svg class="footer__social-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
      twitter: `<svg class="footer__social-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
      linkedin: `<svg class="footer__social-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 4.128 0 2.062 2.062 0 0 1-2.065 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
    };

    footer.innerHTML = `
      <div class="container">
        <div class="footer__top">
          <div class="footer__brand">
            <span class="footer__logo">${C.site.logo.text || C.site.name}</span>
            <p class="footer__desc">${f.description}</p>
          </div>
          <div class="footer__links-col">
            <h4 class="footer__heading">Quick Links</h4>
            <nav class="footer__nav">
              ${C.navbar.links.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}
            </nav>
          </div>
          <div class="footer__social-col">
            <h4 class="footer__heading">Follow Us</h4>
            <div class="footer__social">
              ${C.social
                .map(
                  (s) =>
                    `<a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}" class="footer__social-link">${socialIcons[s.platform] || s.platform.slice(0, 2).toUpperCase()}</a>`
                )
                .join("")}
            </div>
          </div>
        </div>
        <div class="footer__bottom">
          <p class="footer__copyright">${f.copyright}</p>
          <div class="footer__legal">
            ${f.links
              .map((l) => {
                if (l.popup === "privacy" && C.privacyPolicy?.enabled !== false) {
                  return `<button type="button" class="footer__legal-link" id="privacy-policy-open">${l.label}</button>`;
                }
                if (l.popup === "terms" && C.termsOfService?.enabled !== false) {
                  return `<button type="button" class="footer__legal-link" id="terms-of-service-open">${l.label}</button>`;
                }
                return `<a href="${l.href || "#"}">${l.label}</a>`;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  /* ── Privacy Policy Popup ──────────────────────────────── */
  function renderPrivacyModal() {
    const p = C.privacyPolicy;
    if (!p?.enabled) return;

    const content = document.getElementById("privacy-modal-content");
    if (!content) return;

    content.innerHTML = `
      <h2 class="legal-modal__title" id="privacy-modal-title">${p.title || "Privacy Policy"}</h2>
      ${p.lastUpdated ? `<p class="legal-modal__updated">${p.lastUpdated}</p>` : ""}
      ${p.intro ? `<p class="legal-modal__intro">${p.intro}</p>` : ""}
      <div class="legal-modal__sections">
        ${(p.sections || [])
          .map(
            (section) => `
          <section class="legal-modal__section">
            <h3>${section.heading}</h3>
            <p>${section.text}</p>
          </section>`
          )
          .join("")}
      </div>
      <button type="button" class="btn btn--secondary legal-modal__btn" id="privacy-modal-close-btn">${p.closeLabel || "Close"}</button>
    `;
  }

  function openPrivacyModal() {
    const modal = document.getElementById("privacy-modal");
    if (!modal || C.privacyPolicy?.enabled === false) return;

    modal.hidden = false;
    lockBodyScroll();
    requestAnimationFrame(() => modal.classList.add("is-active"));
    document.getElementById("privacy-modal-close").focus({ preventScroll: true });
  }

  function closePrivacyModal() {
    const modal = document.getElementById("privacy-modal");
    if (!modal) return;

    modal.classList.remove("is-active");
    unlockBodyScroll();
    setTimeout(() => {
      modal.hidden = true;
    }, 350);
  }

  function initPrivacyModal() {
    if (C.privacyPolicy?.enabled === false) return;

    renderPrivacyModal();

    const openBtn = document.getElementById("privacy-policy-open");
    const modal = document.getElementById("privacy-modal");
    const backdrop = document.getElementById("privacy-modal-backdrop");
    const closeBtn = document.getElementById("privacy-modal-close");
    const closeBtnInner = document.getElementById("privacy-modal-close-btn");

    if (openBtn) {
      openBtn.addEventListener("click", (e) => {
        e.preventDefault();
        openPrivacyModal();
      });
    }

    backdrop?.addEventListener("click", closePrivacyModal);
    closeBtn?.addEventListener("click", closePrivacyModal);
    closeBtnInner?.addEventListener("click", closePrivacyModal);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && !modal.hidden) closePrivacyModal();
    });
  }

  /* ── Terms of Service Popup ────────────────────────────── */
  function renderTermsModal() {
    const t = C.termsOfService;
    if (!t?.enabled) return;

    const content = document.getElementById("terms-modal-content");
    if (!content) return;

    content.innerHTML = `
      <h2 class="legal-modal__title" id="terms-modal-title">${t.title || "Terms of Service"}</h2>
      ${t.lastUpdated ? `<p class="legal-modal__updated">${t.lastUpdated}</p>` : ""}
      ${t.intro ? `<p class="legal-modal__intro">${t.intro}</p>` : ""}
      <div class="legal-modal__sections">
        ${(t.sections || [])
          .map(
            (section) => `
          <section class="legal-modal__section">
            <h3>${section.heading}</h3>
            <p>${section.text}</p>
          </section>`
          )
          .join("")}
      </div>
      <button type="button" class="btn btn--secondary legal-modal__btn" id="terms-modal-close-btn">${t.closeLabel || "Close"}</button>
    `;
  }

  function openTermsModal() {
    const modal = document.getElementById("terms-modal");
    if (!modal || C.termsOfService?.enabled === false) return;

    modal.hidden = false;
    lockBodyScroll();
    requestAnimationFrame(() => modal.classList.add("is-active"));
    document.getElementById("terms-modal-close").focus({ preventScroll: true });
  }

  function closeTermsModal() {
    const modal = document.getElementById("terms-modal");
    if (!modal) return;

    modal.classList.remove("is-active");
    unlockBodyScroll();
    setTimeout(() => {
      modal.hidden = true;
    }, 350);
  }

  function initTermsModal() {
    if (C.termsOfService?.enabled === false) return;

    renderTermsModal();

    const openBtn = document.getElementById("terms-of-service-open");
    const modal = document.getElementById("terms-modal");
    const backdrop = document.getElementById("terms-modal-backdrop");
    const closeBtn = document.getElementById("terms-modal-close");
    const closeBtnInner = document.getElementById("terms-modal-close-btn");

    if (openBtn) {
      openBtn.addEventListener("click", (e) => {
        e.preventDefault();
        openTermsModal();
      });
    }

    backdrop?.addEventListener("click", closeTermsModal);
    closeBtn?.addEventListener("click", closeTermsModal);
    closeBtnInner?.addEventListener("click", closeTermsModal);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && !modal.hidden) closeTermsModal();
    });
  }

  /* ── Gallery Modal ───────────────────────────────────────── */
  function openGalleryModal(index) {
    galleryIndex = index;
    const modal = document.getElementById("gallery-modal");
    updateGalleryModal();
    modal.hidden = false;
    lockBodyScroll();
    requestAnimationFrame(() => modal.classList.add("is-active"));
    document.getElementById("gallery-modal-close").focus({ preventScroll: true });
  }

  function closeGalleryModal() {
    const modal = document.getElementById("gallery-modal");
    modal.classList.remove("is-active");
    unlockBodyScroll();
    setTimeout(() => {
      modal.hidden = true;
    }, 400);
  }

  function updateGalleryModal() {
    const item = C.gallery.items[galleryIndex];
    const img = document.getElementById("gallery-modal-image");
    const caption = document.getElementById("gallery-modal-caption");

    img.src = item.url;
    img.alt = item.alt;
    caption.textContent = item.caption || "";
    caption.hidden = !item.caption;
  }

  function galleryPrev() {
    galleryIndex = (galleryIndex - 1 + C.gallery.items.length) % C.gallery.items.length;
    updateGalleryModal();
  }

  function galleryNext() {
    galleryIndex = (galleryIndex + 1) % C.gallery.items.length;
    updateGalleryModal();
  }

  function initGalleryModal() {
    document.getElementById("gallery-modal-close").addEventListener("click", closeGalleryModal);
    document.getElementById("gallery-modal-backdrop").addEventListener("click", closeGalleryModal);
    document.getElementById("gallery-modal-prev").addEventListener("click", galleryPrev);
    document.getElementById("gallery-modal-next").addEventListener("click", galleryNext);

    document.addEventListener("keydown", (e) => {
      const modal = document.getElementById("gallery-modal");
      if (modal.hidden) return;
      if (e.key === "Escape") closeGalleryModal();
      if (e.key === "ArrowLeft") galleryPrev();
      if (e.key === "ArrowRight") galleryNext();
    });

    let touchStartX = 0;
    const container = document.querySelector(".gallery-modal__container");
    container.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    container.addEventListener(
      "touchend",
      (e) => {
        const modal = document.getElementById("gallery-modal");
        if (modal.hidden) return;
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) < 50) return;
        if (diff > 0) galleryPrev();
        else galleryNext();
      },
      { passive: true }
    );
  }

  /* ── Testimonial Carousel (Mobile) ─────────────────────── */
  function initTestimonialCarousel() {
    const viewport = document.getElementById("testimonials-viewport");
    const track = document.getElementById("testimonials-track");
    const dots = document.getElementById("testimonials-dots");
    const cards = track.querySelectorAll(".testimonial-card");
    let current = 0;

    cards.forEach((_, i) => {
      const dot = el("button", `testimonials__dot${i === 0 ? " is-active" : ""}`);
      dot.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
      dot.addEventListener("click", () => goTo(i));
      dots.appendChild(dot);
    });

    function isDesktopCarousel() {
      return window.matchMedia("(min-width: 900px)").matches;
    }

    function goTo(index) {
      current = index;

      if (isDesktopCarousel()) {
        track.style.transform = "";
      } else {
        const slideWidth = viewport.clientWidth;
        track.style.transform = `translateX(-${current * slideWidth}px)`;
      }

      dots.querySelectorAll(".testimonials__dot").forEach((d, i) => {
        d.classList.toggle("is-active", i === current);
      });
    }

    document.getElementById("testimonials-prev").addEventListener("click", () => {
      goTo((current - 1 + cards.length) % cards.length);
    });

    document.getElementById("testimonials-next").addEventListener("click", () => {
      goTo((current + 1) % cards.length);
    });

    window.addEventListener("resize", () => goTo(current));

    let touchStartX = 0;
    viewport.addEventListener(
      "touchstart",
      (e) => {
        if (isDesktopCarousel()) return;
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    viewport.addEventListener(
      "touchend",
      (e) => {
        if (isDesktopCarousel()) return;
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) < 50) return;
        if (diff < 0) goTo((current + 1) % cards.length);
        else goTo((current - 1 + cards.length) % cards.length);
      },
      { passive: true }
    );
  }

  /* ── Navbar Behavior ───────────────────────────────────── */
  function initNavbar() {
    const navbar = document.getElementById("navbar");
    const toggle = document.getElementById("navbar-toggle");
    const mobile = document.getElementById("navbar-mobile");
    let savedScrollY = 0;

    function restoreScrollPosition(y) {
      const root = document.documentElement;
      const previousBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, y);
      root.style.scrollBehavior = previousBehavior;
    }

    function closeMobileNav() {
      toggle.setAttribute("aria-expanded", "false");
      mobile.classList.remove("is-open");
      toggle.classList.remove("is-active");
      navbar.classList.remove("navbar--menu-open");
      mobile.setAttribute("aria-hidden", "true");
      document.body.classList.remove("nav-open");
      document.body.style.top = "";
      restoreScrollPosition(savedScrollY);
    }

    function openMobileNav() {
      savedScrollY = window.scrollY || document.documentElement.scrollTop;
      toggle.setAttribute("aria-expanded", "true");
      mobile.classList.add("is-open");
      toggle.classList.add("is-active");
      navbar.classList.add("navbar--menu-open");
      mobile.setAttribute("aria-hidden", "false");
      document.body.classList.add("nav-open");
      document.body.style.top = `-${savedScrollY}px`;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (document.body.classList.contains("nav-open")) return;
        navbar.classList.toggle("is-scrolled", window.scrollY > 60);
      },
      { passive: true }
    );

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      if (open) closeMobileNav();
      else openMobileNav();
    });

    const mobileClose = document.getElementById("navbar-mobile-close");
    if (mobileClose) {
      mobileClose.addEventListener("click", closeMobileNav);
    }

    mobile.addEventListener("click", (e) => {
      if (e.target === mobile) closeMobileNav();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobile.classList.contains("is-open")) {
        closeMobileNav();
      }
    });

    document.querySelectorAll(".navbar__link, .navbar__cta, .footer__nav a, .hero__actions a").forEach((link) => {
      link.addEventListener("click", smoothScroll);
    });

    mobile.querySelectorAll(".navbar__mobile-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        closeMobileNav();

        if (!href || !href.startsWith("#") || href === "#") {
          if (href === "#") e.preventDefault();
          return;
        }

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        requestAnimationFrame(() => {
          const offset = navbar.offsetHeight;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: "smooth" });
        });
      });
    });
  }

  function smoothScroll(e) {
    const href = e.currentTarget.getAttribute("href");
    if (!href || !href.startsWith("#") || href === "#") {
      if (href === "#") e.preventDefault();
      return;
    }
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = document.getElementById("navbar").offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }

  /* ── Scroll Reveal ─────────────────────────────────────── */
  function initReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }

  /* ── Stats Counter ─────────────────────────────────────── */
  function initStatsCounter() {
    const values = document.querySelectorAll(".stats__value[data-target]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseFloat(el.dataset.target);
          const suffix = el.dataset.suffix || "";
          const duration = 2000;
          const start = performance.now();

          function animate(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(target * eased);
            el.textContent = `${current.toLocaleString()}${suffix}`;
            if (progress < 1) requestAnimationFrame(animate);
          }

          requestAnimationFrame(animate);
          observer.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    values.forEach((v) => observer.observe(v));
  }

  /* ── Init ──────────────────────────────────────────────── */
  function init() {
    applyTheme();
    renderNavbar();
    renderHero();
    renderServices();
    renderWhy();
    renderGallery();
    renderTestimonials();
    renderFAQ();
    renderContact();
    renderFooter();
    initNavbar();
    initGalleryModal();
    initPrivacyModal();
    initTermsModal();
    initReveal();
    initStatsCounter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
