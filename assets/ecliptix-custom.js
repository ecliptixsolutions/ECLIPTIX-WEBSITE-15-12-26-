(function () {
  const THEME_KEY = "ecliptix-theme";
  const GA_MEASUREMENT_ID = "G-PKC0BPJ9NH";
  const LOGO_SRC = "/assets/ecliptix-solutions-logo-transparent.png";
  const BRAND_TEXT = "ECLIPTIX SOLUTIONS";
  const CONTACT_ENDPOINT = "/contact-submit.php";
  const SOCIAL_LINKS = {
    Instagram: "https://www.instagram.com/ecliptixsolutions?igsh=MXg3emw4N3hzYm5vNA==",
    Facebook: "https://www.facebook.com/story.php?story_fbid=122144305844869311&id=61576079351668",
    LinkedIn: "https://www.linkedin.com/company/ecliptix-solutions/",
    YouTube: "https://youtube.com/@ecliptixsolutions?si=4OV5Pg-aia8-SmIf",
  };
  const PROJECT_IMAGES = {
    "project-fit-n-fyt-software": {
      src: "/assets/projects/fitnfyt-software-dashboard.webp",
      alt: "Fit.N.Fyt gym management software dashboard preview",
    },
    "project-fit-n-fyt-website": {
      src: "/assets/projects/fitnfyt-website.webp",
      alt: "Fit.N.Fyt fitness website homepage preview",
    },
    "project-janani-womens-hospital": {
      src: "/assets/projects/janani-womens-hospital.webp",
      alt: "Janani Women's Hospital homepage preview",
    },
    "project-vinayak-hospital": {
      src: "/assets/projects/vinayak-enterprise.webp",
      alt: "Vinayak Enterprise homepage preview",
    },
    "project-vinayak-enterprise": {
      src: "/assets/projects/vinayak-enterprise.webp",
      alt: "Vinayak Enterprise homepage preview",
    },
    "project-elura-jewels": {
      src: "/assets/projects/elura-jewels.webp",
      alt: "Elura Jewels jewellery showcase homepage preview",
    },
    "project-enreach-global": {
      src: "/assets/projects/enreach-global.webp",
      alt: "Enreach Global homepage hero preview",
    },
    "project-janani-careorbit": {
      src: "/assets/projects/hrms-thumbnail.webp",
      alt: "Janani CareOrbit healthcare platform preview",
    },
    "project-quebec-consultancy": {
      src: "/assets/projects/quebec-consultancy.jpg",
      alt: "Quebec Consultancy website hero section preview",
    },
    "project-vynkcard": {
      src: "/assets/projects/vynkcard.jpg",
      alt: "VynkCard website hero section preview",
    },
    "project-arise-healthcare-solutions": {
      src: "/assets/projects/arise-healthcare-solutions.jpg",
      alt: "Arise Healthcare Solutions website preview",
    },
    "project-hrms": {
      src: "/assets/projects/hrms-thumbnail.webp",
      alt: "Human Resource Management System dashboard",
    },
  };

  const sunIcon = '<svg class="ecliptix-theme-toggle__sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const moonIcon = '<svg class="ecliptix-theme-toggle__moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 14.4A8.6 8.6 0 0 1 9.6 3 7.2 7.2 0 1 0 21 14.4Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
  let lastTrackedPath = `${window.location.pathname}${window.location.search}`;

  function getPreferredTheme() {
    try {
      const stored = localStorage.getItem(THEME_KEY);
      if (stored === "light" || stored === "dark") return stored;
    } catch (error) {
      // Storage can be unavailable in strict privacy modes.
    }

    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function applyTheme(theme) {
    const nextTheme = theme === "light" ? "light" : "dark";
    const root = document.documentElement;
    root.dataset.theme = nextTheme;
    root.classList.toggle("dark", nextTheme === "dark");
    root.style.colorScheme = nextTheme;

    document.querySelectorAll(".ecliptix-theme-toggle").forEach((button) => {
      button.setAttribute("aria-pressed", String(nextTheme === "light"));
      button.setAttribute("aria-label", nextTheme === "light" ? "Switch to dark mode" : "Switch to light mode");
      button.setAttribute("title", nextTheme === "light" ? "Switch to dark mode" : "Switch to light mode");
    });
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      // Theme still applies for the current page even if persistence is blocked.
    }
    applyTheme(theme);
  }

  function findHeaderBrand() {
    const links = Array.from(document.querySelectorAll('header a[href="/"], header a[href="./"], header a[href="/index.html"]'));
    return links.find((link) => link.textContent.trim().toUpperCase().includes(BRAND_TEXT)) || links[0] || null;
  }

  function upgradeBrandLink(link) {
    if (!link || link.dataset.ecliptixLogoReady === "true") return;

    link.dataset.ecliptixLogoReady = "true";
    link.classList.add("ecliptix-logo-link");
    link.setAttribute("aria-label", "Ecliptix Solutions home");
    link.innerHTML = "";

    const image = document.createElement("img");
    image.src = LOGO_SRC;
    image.alt = "Ecliptix Solutions";
    image.width = 512;
    image.height = 288;
    image.decoding = "async";
    image.fetchPriority = "high";
    image.addEventListener("error", () => {
      link.classList.add("ecliptix-logo-missing");
      link.textContent = BRAND_TEXT;
    }, { once: true });

    link.appendChild(image);
  }

  function upgradeFooterBrand() {
    const candidates = Array.from(document.querySelectorAll("footer div, footer a"));
    const brand = candidates.find((node) => node.textContent.trim().toUpperCase() === BRAND_TEXT);
    if (!brand || brand.dataset.ecliptixLogoReady === "true") return;

    brand.dataset.ecliptixLogoReady = "true";
    brand.classList.add("ecliptix-logo-link");
    brand.setAttribute("aria-label", "Ecliptix Solutions");
    brand.innerHTML = `<img src="${LOGO_SRC}" alt="Ecliptix Solutions" width="512" height="288" loading="lazy" decoding="async">`;
  }

  function ensureThemeToggle() {
    const header = document.querySelector("header");
    const nav = header && header.querySelector("nav");
    if (!nav || nav.querySelector(".ecliptix-theme-toggle")) return;

    const actionGroups = Array.from(nav.children).filter((child) => child instanceof HTMLElement);
    const target = actionGroups[actionGroups.length - 1] || nav;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ecliptix-theme-toggle";
    button.innerHTML = `${sunIcon}${moonIcon}`;
    button.addEventListener("click", () => {
      const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
      saveTheme(current === "light" ? "dark" : "light");
    });

    target.insertBefore(button, target.firstElementChild || null);
    applyTheme(document.documentElement.dataset.theme || getPreferredTheme());
  }

  function ensureProjectImages() {
    let shouldRealignHash = false;

    Object.entries(PROJECT_IMAGES).forEach(([id, imageData]) => {
      const card = document.getElementById(id);
      if (!card || card.dataset.ecliptixProjectImageReady === "true") return;

      const existingImage = card.querySelector(".ecliptix-project-image");
      if (existingImage) {
        card.dataset.ecliptixProjectImageReady = "true";
        return;
      }

      const legacyHero = card.firstElementChild;
      const media = document.createElement("div");
      media.className = "ecliptix-project-media";

      const image = document.createElement("img");
      image.className = "ecliptix-project-image";
      image.src = imageData.src;
      image.alt = imageData.alt;
      image.loading = "lazy";
      image.decoding = "async";
      image.width = 1280;
      image.height = 800;

      media.appendChild(image);
      card.insertBefore(media, legacyHero);
      if (legacyHero) {
        legacyHero.classList.add("ecliptix-project-legacy-hero");
        legacyHero.setAttribute("aria-hidden", "true");
      }
      card.dataset.ecliptixProjectImageReady = "true";

      if (window.location.hash === `#${id}`) {
        shouldRealignHash = true;
      }
    });

    if (shouldRealignHash) {
      realignProjectHash();
    }
  }

  function realignProjectHash() {
    const id = window.location.hash.slice(1);
    if (!id || !PROJECT_IMAGES[id]) return;

    const card = document.getElementById(id);
    if (!card) return;

    window.requestAnimationFrame(() => {
      card.scrollIntoView({
        block: "start",
        inline: "nearest",
      });
    });
  }

  function enhanceDifferenceHeading() {
    const headings = Array.from(document.querySelectorAll("h2"));
    const heading = headings.find((node) => node.textContent.trim() === "Ecliptix Solutions vs. random freelancers.");
    if (!heading || heading.dataset.ecliptixDifferenceHeadingReady === "true") return;

    heading.dataset.ecliptixDifferenceHeadingReady = "true";
    heading.classList.add("ecliptix-difference-heading");
    heading.textContent = "Ecliptix Solutions vs. random freelancers.";

    const intro = heading.closest("div");
    if (intro) {
      intro.classList.add("ecliptix-difference-intro");
    }
  }

  function enhanceSocialLinks() {
    Object.entries(SOCIAL_LINKS).forEach(([label, href]) => {
      document.querySelectorAll(`footer a[aria-label="${label}"]`).forEach((link) => {
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      });
    });
  }

  function icon(name) {
    const icons = {
      badge: '<path d="m15 7 2 2 4-4"/><path d="M9.5 3.2 12 2l2.5 1.2 2.7-.2 1.4 2.3 2.3 1.4-.2 2.7L22 12l-1.2 2.5.2 2.7-2.3 1.4-1.4 2.3-2.7-.2L12 22l-2.5-1.2-2.7.2-1.4-2.3-2.3-1.4.2-2.7L2 12l1.2-2.5L3 6.8l2.3-1.4 1.4-2.3z"/>',
      check: '<path d="M20 6 9 17l-5-5"/>',
      fileSearch: '<path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M4 10V4a2 2 0 0 1 2-2h8l6 6v3"/><path d="M8 18h1"/><circle cx="15" cy="17" r="3"/><path d="m17.2 19.2 2.8 2.8"/>',
      fileText: '<path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/><path d="M4 22V4a2 2 0 0 1 2-2h8l6 6v14z"/>',
      shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
      shieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
      zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46L12 9h8a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46L12 14z"/>',
      arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    };
    return `<svg class="ecliptix-reinstate__svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.check}</svg>`;
  }

  function featureList(items) {
    return `<ul class="ecliptix-reinstate__features">${items.map((item) => `<li>${icon("check")}<span>${item}</span></li>`).join("")}</ul>`;
  }

  function planCard(plan) {
    return `<article class="ecliptix-reinstate-card ${plan.popular ? "ecliptix-reinstate-card--popular" : ""}">
      ${plan.popular ? '<div class="ecliptix-reinstate-card__ribbon">Most Popular</div>' : ""}
      <div class="ecliptix-reinstate-card__top">
        <div class="ecliptix-reinstate-card__icon ecliptix-reinstate-card__icon--${plan.tone}">${icon(plan.icon)}</div>
        <div>
          <p class="ecliptix-reinstate-card__kicker">${plan.kicker}</p>
          <h3>${plan.name}</h3>
        </div>
      </div>
      <div class="ecliptix-reinstate-card__price">${plan.price}</div>
      <p class="ecliptix-reinstate-card__tagline">${plan.tagline}</p>
      <p class="ecliptix-reinstate-card__description">${plan.description}</p>
      <div class="ecliptix-reinstate-card__block">
        <h4>Suitable For</h4>
        <div class="ecliptix-reinstate-card__chips">${plan.suitable.map((item) => `<span>${item}</span>`).join("")}</div>
      </div>
      <div class="ecliptix-reinstate-card__block">
        <h4>${plan.featuresTitle}</h4>
        ${featureList(plan.features)}
      </div>
      <div class="ecliptix-reinstate__info">${icon("shieldCheck")}<span>${plan.guarantee}</span></div>
      <div class="ecliptix-reinstate__bonus"><strong>Bonus</strong><span>${plan.bonus}</span></div>
      <a class="ecliptix-reinstate__button" href="/contact" aria-label="${plan.cta} for ${plan.name}">${plan.cta} ${icon("arrow")}</a>
    </article>`;
  }

  function shieldPlanCard() {
    return `<article class="ecliptix-reinstate-card ecliptix-reinstate-card--wide">
      <div class="ecliptix-reinstate-card__top">
        <div class="ecliptix-reinstate-card__icon ecliptix-reinstate-card__icon--blue">${icon("shield")}</div>
        <div>
          <p class="ecliptix-reinstate-card__kicker">Annual Protection</p>
          <h3>ShieldPlan</h3>
        </div>
      </div>
      <p class="ecliptix-reinstate-card__description">Proactive account protection for sellers who want ongoing appeal coverage, monitoring, and expert guidance.</p>
      <div class="ecliptix-reinstate-mini">
        <div><span>Basic</span><strong>£99/year</strong><small>10 ASIN Appeals</small></div>
        <div><span>Advance</span><strong>£139/year</strong><small>20 ASIN Appeals</small></div>
        <div class="is-highlighted"><span>Unlimited</span><strong>£189/year</strong><small>Unlimited Appeals</small></div>
      </div>
      ${featureList(["Annual Monitoring", "Unlimited Consultations", "Appeal Drafting", "POA", "Email Support", "Phone Support", "One Amazon Account"])}
      <div class="ecliptix-reinstate__info">${icon("shieldCheck")}<span>Built for continuous seller account protection.</span></div>
      <div class="ecliptix-reinstate__bonus"><strong>Bonus</strong><span>Annual appeal readiness review</span></div>
      <a class="ecliptix-reinstate__button" href="/contact" aria-label="Protect my Amazon account">Protect My Account ${icon("arrow")}</a>
    </article>`;
  }

  function selfServeCard() {
    return `<article class="ecliptix-reinstate-card">
      <div class="ecliptix-reinstate-card__top">
        <div class="ecliptix-reinstate-card__icon ecliptix-reinstate-card__icon--neutral">${icon("fileText")}</div>
        <div>
          <p class="ecliptix-reinstate-card__kicker">DIY Appeal Kit</p>
          <h3>SelfServe Kit</h3>
        </div>
      </div>
      <div class="ecliptix-reinstate-card__price">£89</div>
      <p class="ecliptix-reinstate-card__description">For experienced sellers needing successful appeal formats and violation-specific structure.</p>
      ${featureList(["2 Recent Appeal Formats", "Violation Specific Templates", "Email Delivery", "One Time Purchase"])}
      <div class="ecliptix-reinstate__info ecliptix-reinstate__info--notice">${icon("fileText")}<span>No Refund. No Case Ownership.</span></div>
      <div class="ecliptix-reinstate__bonus"><strong>Bonus</strong><span>Quick-start appeal checklist</span></div>
      <a class="ecliptix-reinstate__button" href="/contact" aria-label="Download Amazon appeal kit">Download Appeal Kit ${icon("arrow")}</a>
    </article>`;
  }

  function faqItem(question, answer) {
    return `<details class="ecliptix-reinstate-faq__item">
      <summary><span>${question}</span><span class="ecliptix-reinstate-faq__plus" aria-hidden="true"></span></summary>
      <p>${answer}</p>
    </details>`;
  }

  function createReinstatementSection() {
    const plans = [
      {
        name: "QuickFix",
        kicker: "Standard Appeal",
        price: "£189",
        tone: "green",
        icon: "shieldCheck",
        tagline: "Perfect for straightforward Amazon suspensions.",
        description: "A focused appeal package for clear policy issues that need fast root-cause documentation and a professional Plan of Action.",
        suitable: ["Late Shipment Rate", "ODR Violations", "Listing Errors", "Condition Complaints", "Expired Products", "Wrong Item Sent"],
        featuresTitle: "Included",
        features: ["Full Account Review", "Root Cause Diagnosis", "Custom Appeal Letter", "Personalized Plan of Action", "Email Support", "One Revision", "Delivery within 48-72 Hours"],
        guarantee: "100% Refund if Account Isn't Reinstated*",
        bonus: "Free Repeat Appeal",
        cta: "Start My Appeal",
      },
      {
        name: "CaseBuilder",
        kicker: "Complex Appeal",
        price: "£419",
        tone: "yellow",
        icon: "fileSearch",
        popular: true,
        tagline: "Ideal for complex and evidence-heavy suspensions.",
        description: "A deeper compliance package for cases that need evidence mapping, invoice review, and sustained appeal iteration.",
        suitable: ["IP Complaints", "Inauthentic Claims", "Section 3 Violations", "Related Accounts", "Trademark Issues", "Patent Disputes"],
        featuresTitle: "Everything in QuickFix, plus",
        features: ["Evidence Mapping", "Invoice Review", "Compliance Documentation", "Unlimited Revisions", "Phone + Email Support", "3-5 Day Delivery"],
        guarantee: "100% Refund*",
        bonus: "Free Repeat Appeal",
        cta: "Get Expert Assistance",
      },
      {
        name: "RapidRescue",
        kicker: "Priority Appeal",
        price: "£649",
        tone: "red",
        icon: "zap",
        tagline: "For urgent, high-revenue or already rejected cases.",
        description: "Priority recovery support for sensitive cases where speed, escalation handling, and account-health strategy matter most.",
        suitable: ["High Revenue Accounts", "Repeat Appeal Rejections", "Funds Withheld", "Linked Accounts"],
        featuresTitle: "Includes",
        features: ["Everything in CaseBuilder", "Dedicated Appeals Manager", "24 Hour Priority Delivery", "Escalation Handling", "Account Health Calls", "Priority Phone Support"],
        guarantee: "50-70% Refund (case dependent)",
        bonus: "Free Repeat Appeal",
        cta: "Priority Recovery",
      },
    ];

    const trustItems = ["Amazon Policy Specialists", "Custom Appeal Documents", "Root Cause Analysis", "Dedicated Case Managers", "Multi-Marketplace Expertise", "100% Human Written Appeals"];
    const faqs = [
      ["How long does reinstatement take?", "Straightforward appeals are usually prepared within 48-72 hours. Complex cases can take 3-5 days for review, documentation, and evidence mapping before submission."],
      ["Do you use templates?", "No. Every appeal is written by a human specialist around your suspension notice, account history, evidence, root cause, corrective actions, and preventive controls."],
      ["Do I need invoices?", "For inauthentic, IP, Section 3, and evidence-heavy cases, invoices or supplier documentation can be important. We review what you have and tell you exactly what is usable."],
      ["What happens if Amazon rejects my appeal?", "Depending on the package, we revise the appeal, strengthen the evidence, and prepare a repeat response that addresses Amazon's rejection reason directly."],
      ["Which package should I choose?", "QuickFix is best for clear operational issues. CaseBuilder is recommended for IP, inauthentic, Section 3, or related-account cases. RapidRescue is for urgent or previously rejected suspensions."],
    ];

    const section = document.createElement("section");
    section.id = "amazon-reinstatement-plans";
    section.className = "ecliptix-reinstate";
    section.innerHTML = `<div class="ecliptix-reinstate__inner">
      <div class="ecliptix-reinstate__header">
        <p class="ecliptix-reinstate__eyebrow">Amazon Suspension Appeal Services</p>
        <h2>Amazon <span>Account Reinstatement</span> Plans</h2>
        <p>Professional appeal services designed to recover suspended Amazon Seller Accounts through custom documentation, compliance expertise, and Amazon policy specialists.</p>
      </div>
      <div class="ecliptix-reinstate__trust" aria-label="Amazon reinstatement trust signals">
        ${trustItems.map((item) => `<span>${icon("badge")}${item}</span>`).join("")}
      </div>
      <div class="ecliptix-reinstate__grid ecliptix-reinstate__grid--primary">
        ${plans.map(planCard).join("")}
      </div>
      <div class="ecliptix-reinstate__grid ecliptix-reinstate__grid--secondary">
        ${shieldPlanCard()}
        ${selfServeCard()}
      </div>
      <div class="ecliptix-reinstate-cta">
        <div>
          <h3>Not Sure Which Plan Fits Your Suspension?</h3>
          <p>Speak with our Amazon reinstatement specialists for a free case assessment before selecting a package.</p>
        </div>
        <div class="ecliptix-reinstate-cta__actions">
          <a class="ecliptix-reinstate__button" href="/contact">Book Free Consultation ${icon("arrow")}</a>
          <a class="ecliptix-reinstate__button ecliptix-reinstate__button--ghost" href="https://wa.me/919227165991" target="_blank" rel="noopener noreferrer">WhatsApp an Expert ${icon("arrow")}</a>
        </div>
        <div class="ecliptix-reinstate-cta__arrow" aria-hidden="true">${icon("arrow")}</div>
      </div>
      <div class="ecliptix-reinstate-faq">
        <div class="ecliptix-reinstate-faq__intro">
          <p class="ecliptix-reinstate__eyebrow">FAQ</p>
          <h3>Common appeal questions, answered clearly.</h3>
        </div>
        <div class="ecliptix-reinstate-faq__list">
          ${faqs.map(([question, answer]) => faqItem(question, answer)).join("")}
        </div>
      </div>
    </div>`;
    return section;
  }

  function ensureReinstatementPlans() {
    if (document.getElementById("amazon-reinstatement-plans")) return;

    const amazonSection = document.getElementById("amazon");
    if (!amazonSection || !amazonSection.parentElement) return;

    amazonSection.insertAdjacentElement("afterend", createReinstatementSection());
  }

  function enhanceSiteChrome() {
    applyTheme(document.documentElement.dataset.theme || getPreferredTheme());
    upgradeBrandLink(findHeaderBrand());
    upgradeFooterBrand();
    ensureThemeToggle();
    ensureHeroCarousel();
    ensureProjectImages();
    enhanceDifferenceHeading();
    enhanceSocialLinks();
    ensureReinstatementPlans();
    realignProjectHash();
  }

  function isBlogHref(href) {
    if (!href) return false;
    try {
      const url = new URL(href, window.location.href);
      return url.origin === window.location.origin && url.pathname.replace(/\/+$/, "") === "/blog";
    } catch (error) {
      return false;
    }
  }

  function forceStaticBlogNavigation(event) {
    const link = event.target.closest && event.target.closest("a[href]");
    if (!link || !isBlogHref(link.getAttribute("href")) || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    window.location.assign("/blog/");
  }

  function trackRouteChange() {
    const nextPath = `${window.location.pathname}${window.location.search}`;
    if (nextPath === lastTrackedPath) return;
    lastTrackedPath = nextPath;

    if (typeof window.gtag === "function") {
      window.gtag("config", GA_MEASUREMENT_ID, {
        page_path: nextPath,
      });
    }

    if (typeof window.fbq === "function") {
      window.fbq("track", "PageView");
    }
  }

  function installSpaRouteTracking() {
    if (window.__ecliptixRouteTrackingInstalled) return;
    window.__ecliptixRouteTrackingInstalled = true;

    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;

    history.pushState = function (...args) {
      const result = originalPushState.apply(this, args);
      window.setTimeout(trackRouteChange, 0);
      return result;
    };

    history.replaceState = function (...args) {
      const result = originalReplaceState.apply(this, args);
      window.setTimeout(trackRouteChange, 0);
      return result;
    };

    window.addEventListener("popstate", () => window.setTimeout(trackRouteChange, 0));
    window.addEventListener("hashchange", () => window.setTimeout(trackRouteChange, 0));
  }

  function isContactForm(form) {
    return form instanceof HTMLFormElement &&
      form.querySelector('[name="name"]') &&
      form.querySelector('[name="email"]') &&
      form.querySelector('[name="message"]') &&
      form.querySelector('button[type="submit"]');
  }

  function ensureContactStatus(form) {
    let status = form.querySelector(".ecliptix-contact-status");
    if (status) return status;

    status = document.createElement("div");
    status.className = "ecliptix-contact-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    const button = form.querySelector('button[type="submit"]');
    if (button && button.parentElement) {
      button.parentElement.appendChild(status);
    } else {
      form.appendChild(status);
    }
    return status;
  }

  function setContactStatus(form, state, message) {
    const status = ensureContactStatus(form);
    status.dataset.state = state;
    status.textContent = message;
  }

  function showContactSuccess(form) {
    form.innerHTML = '<div class="ecliptix-contact-success"><h3>Thanks - we have got your note.</h3><p>Your enquiry was sent to Ecliptix Solutions. We will be in touch within a working day.</p></div>';
  }

  async function submitContactForm(event) {
    const form = event.target;
    if (!isContactForm(form)) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    if (form.dataset.ecliptixSubmitting === "true") return;
    if (typeof form.reportValidity === "function" && !form.reportValidity()) return;

    const button = form.querySelector('button[type="submit"]');
    const originalButtonText = button ? button.textContent : "";
    form.dataset.ecliptixSubmitting = "true";
    if (button) {
      button.disabled = true;
      button.textContent = "Sending...";
    }
    setContactStatus(form, "pending", "Sending your enquiry...");

    try {
      const formData = new FormData(form);
      const payload = {
        name: String(formData.get("name") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        company: String(formData.get("company") || "").trim(),
        message: String(formData.get("message") || "").trim(),
        page: window.location.href,
      };

      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.ok !== true) {
        throw new Error(result.message || "Could not send your enquiry.");
      }

      showContactSuccess(form);
    } catch (error) {
      setContactStatus(form, "error", error.message || "Could not send your enquiry. Please try WhatsApp or email.");
      if (button) {
        button.disabled = false;
        button.textContent = originalButtonText || "Send message";
      }
      form.dataset.ecliptixSubmitting = "false";
    }
  }

  document.addEventListener("click", forceStaticBlogNavigation, true);
  document.addEventListener("submit", submitContactForm, true);
  installSpaRouteTracking();
  applyTheme(document.documentElement.dataset.theme || getPreferredTheme());

  function scheduleEnhancement(delay = 0) {
    window.setTimeout(() => window.requestAnimationFrame(enhanceSiteChrome), delay);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => scheduleEnhancement(), { once: true });
  } else {
    scheduleEnhancement();
  }

  window.addEventListener("load", () => scheduleEnhancement(), { once: true });
  [300, 1200, 2500].forEach(scheduleEnhancement);
  window.addEventListener("hashchange", () => [0, 150, 500].forEach(scheduleEnhancement));

  const observer = new MutationObserver(() => {
    const headerReady = document.querySelector("header .ecliptix-logo-link img") && document.querySelector("header .ecliptix-theme-toggle");
    const footerReady = document.querySelector("footer .ecliptix-logo-link img");
    const projectsReady = Object.keys(PROJECT_IMAGES).every((id) => {
      const card = document.getElementById(id);
      return !card || card.dataset.ecliptixProjectImageReady === "true";
    });
    if (headerReady && footerReady && projectsReady) return;
    window.requestAnimationFrame(enhanceSiteChrome);
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });




  /* =========================================================================
   * HERO CAROUSEL v3 — horizontal sliding track
   * 2000 ms autoplay · translateX strip · 60% image · GPU-accelerated
   * ======================================================================= */
  const ESC_DURATION = 2000;   // ms between slide advances
  const ESC_TRANS_MS = 820;    // must match CSS transition on .esc-track (800ms + buffer)

  const ESC_SLIDES = [
    { id:"amazon-spn", eyebrow:"Amazon SPN Partner",
      headline:"Official Amazon SPN Partner &mdash; Helping Brands <mark>Scale Faster</mark>",
      desc:"End-to-end Amazon account management, listing optimisation, PPC, A+ content, Brand Registry and reinstatement &mdash; all under one roof.",
      bullets:["Amazon Account Management","Product Listing & SEO","Sponsored Ads & PPC","A+ Content & Store Design","Brand Registry Support","Account Reinstatement"],
      cta1:{label:"Explore Amazon Services",href:"/services"}, cta2:{label:"Book Free Audit",href:"/contact"},
      img:"https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&q=88&auto=format&fit=crop",
      imgAlt:"Amazon Seller Central analytics dashboard showing sales growth",
      badges:[
        {pos:"tl",icon:"&#x1F3C6;",color:"amber", title:"Amazon SPN Certified",  sub:"Service Provider Network"},
        {pos:"tr",icon:"&#x2B50;",color:"amber",  title:"Listing Optimised",     sub:"100% SEO compliance"},
        {pos:"br",icon:"&#x1F4C8;",color:"green", title:"7-Figure Growth",       sub:"Avg client revenue uplift"},
        {pos:"bl",icon:"&#x1F6E1;&#xFE0F;",color:"blue", title:"Account Protected",sub:"Policy & health monitoring"},
      ],
      stats:[{value:"500+",label:"ASINs Managed"},{value:"&#x20B9;50 Cr+",label:"GMV Generated"},{value:"98%",label:"Reinstatement Rate"}],
      blobA:"rgba(245,158,11,0.14)",blobB:"rgba(251,191,36,0.09)" },
    { id:"shopify-dev", eyebrow:"Shopify Experts",
      headline:"Custom Shopify Stores Built to <mark>Convert &amp; Scale</mark>",
      desc:"Pixel-perfect storefronts, lightning-fast checkouts, and bespoke Shopify apps &mdash; eCommerce experiences that turn browsers into buyers.",
      bullets:["Shopify & Shopify Plus Dev","Custom Theme Design","Store Migration & Re-platform","Conversion Rate Optimisation","Speed & Core Web Vitals","Custom Shopify Apps"],
      cta1:{label:"View Shopify Work",href:"/portfolio"}, cta2:{label:"Get a Free Quote",href:"/contact"},
      img:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=88&auto=format&fit=crop",
      imgAlt:"Premium Shopify storefront on desktop and mobile showing product page",
      badges:[
        {pos:"tr",icon:"&#x1F6D2;",color:"green",  title:"Shopify Plus Partner",  sub:"Certified development"},
        {pos:"bl",icon:"&#x26A1;",color:"amber",   title:"99 PageSpeed Score",    sub:"Lightning-fast stores"},
        {pos:"br",icon:"&#x1F4B0;",color:"purple", title:"3.8x Avg Conversion",  sub:"vs industry baseline"},
      ],
      stats:[{value:"80+",label:"Stores Built"},{value:"3.8x",label:"Avg Conv. Lift"},{value:"<2s",label:"Load Time"}],
      blobA:"rgba(16,185,129,0.14)",blobB:"rgba(5,150,105,0.09)" },
    { id:"flipkart", eyebrow:"Flipkart Marketplace",
      headline:"Grow Your Brand on Flipkart &mdash; <mark>Listings That Sell</mark>",
      desc:"Catalogue creation, listing optimisation, Flipkart Ads and Brand Store setup &mdash; full seller journey management so your products rank higher.",
      bullets:["Catalogue Creation & Upload","Listing Optimisation & SEO","Flipkart Ads Management","Brand Store Setup","Order & Inventory Mgmt","Seller Rating Management"],
      cta1:{label:"Grow on Flipkart",href:"/services"}, cta2:{label:"Talk to an Expert",href:"/contact"},
      img:"https://images.unsplash.com/photo-1553413077-190dd305871c?w=1200&q=88&auto=format&fit=crop",
      imgAlt:"eCommerce seller dashboard showing orders, revenue and analytics",
      badges:[
        {pos:"tl",icon:"&#x1F3C5;",color:"orange",title:"Verified Seller",       sub:"Flipkart certified"},
        {pos:"tr",icon:"&#x1F4E6;",color:"amber", title:"5K+ Listings",          sub:"Managed & optimised"},
        {pos:"br",icon:"&#x1F4CA;",color:"green", title:"+180% Impressions",     sub:"Avg first 90 days"},
      ],
      stats:[{value:"5K+",label:"Listings Managed"},{value:"+180%",label:"Avg Impressions"},{value:"40+",label:"Brands Scaled"}],
      blobA:"rgba(249,115,22,0.14)",blobB:"rgba(234,88,12,0.09)" },
    { id:"walmart", eyebrow:"Walmart Marketplace",
      headline:"Take Indian Brands <mark>Global</mark> via Walmart Marketplace",
      desc:"Helping established brands enter the US market &mdash; listings, catalogue compliance, advertising strategy and cross-border fulfilment, end to end.",
      bullets:["Walmart Seller Account Setup","Product Listing & Compliance","International Catalogue Mgmt","Walmart Connect Advertising","Cross-border Fulfilment","Performance Analytics"],
      cta1:{label:"Go Global with Us",href:"/services"}, cta2:{label:"Book a Strategy Call",href:"/contact"},
      img:"https://images.unsplash.com/photo-1542744094-3a31f272c490?w=1200&q=88&auto=format&fit=crop",
      imgAlt:"Global commerce dashboard showing international sales analytics",
      badges:[
        {pos:"tr",icon:"&#x1F30D;",color:"blue",   title:"Global Commerce",      sub:"US market entry ready"},
        {pos:"bl",icon:"&#x1F680;",color:"purple", title:"30-Day Launch Track",  sub:"Fast onboarding"},
        {pos:"br",icon:"&#x1F4C8;",color:"green",  title:"220% Avg YoY Growth", sub:"Verified results"},
      ],
      stats:[{value:"12+",label:"Countries Served"},{value:"220%",label:"Avg YoY Growth"},{value:"30d",label:"Launch Track"}],
      blobA:"rgba(59,130,246,0.14)",blobB:"rgba(29,78,216,0.09)" },
    { id:"ecommerce", eyebrow:"Full eCommerce Ecosystem",
      headline:"Complete eCommerce Platforms &mdash; <mark>Built to Grow</mark>",
      desc:"WooCommerce, Magento, or fully custom storefronts with integrated ERP, CRM, payment gateways and inventory &mdash; infrastructure that scales with you.",
      bullets:["WooCommerce & Magento Dev","Custom eCommerce Builds","ERP & Inventory Integration","Payment Gateway Setup","CRM & Automation Wiring","Security & Performance"],
      cta1:{label:"Build Your Store",href:"/services"}, cta2:{label:"See Our Work",href:"/portfolio"},
      img:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=88&auto=format&fit=crop",
      imgAlt:"Modern eCommerce dashboard with orders, inventory and analytics panels",
      badges:[
        {pos:"tr",icon:"&#x1F6CD;&#xFE0F;",color:"purple",title:"Multi-platform Ready", sub:"Any stack, any scale"},
        {pos:"bl",icon:"&#x1F512;",color:"green",  title:"PCI-DSS Compliant",    sub:"Secure by default"},
        {pos:"br",icon:"&#x2699;&#xFE0F;",color:"cyan", title:"ERP + CRM Ready",sub:"Fully integrated"},
      ],
      stats:[{value:"50+",label:"Stores Delivered"},{value:"99.9%",label:"Uptime SLA"},{value:"6+",label:"Platforms Supported"}],
      blobA:"rgba(139,92,246,0.14)",blobB:"rgba(109,40,217,0.09)" },
    { id:"digital-growth", eyebrow:"Complete Digital Growth",
      headline:"Your Full-Stack Digital Growth <mark>Partner</mark>",
      desc:"Websites, SEO, performance ads, CRM automation, AI workflows and brand design &mdash; everything to turn digital presence into measurable, compounding growth.",
      bullets:["Website & Software Dev","SEO & Content Strategy","Google & Meta Ads","CRM & AI Automation","UI/UX & Brand Design","Analytics & Reporting"],
      cta1:{label:"Explore All Services",href:"/services"}, cta2:{label:"Free Consultation",href:"/contact"},
      img:"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=88&auto=format&fit=crop",
      imgAlt:"Business growth dashboard showing marketing analytics and lead generation",
      badges:[
        {pos:"tr",icon:"&#x1F916;",color:"cyan",  title:"AI-Powered",           sub:"Intelligent automation"},
        {pos:"bl",icon:"&#x1F4E3;",color:"blue",  title:"Performance Ads",      sub:"Proven ROAS results"},
        {pos:"br",icon:"&#x1F3AF;",color:"rose",  title:"100+ Brands",          sub:"Powered & growing"},
      ],
      stats:[{value:"100+",label:"Businesses Powered"},{value:"6 yrs+",label:"Digital Expertise"},{value:"End-to-end",label:"Strategy to Growth"}],
      blobA:"rgba(34,211,238,0.14)",blobB:"rgba(6,182,212,0.09)" },
  ];

  const ESC_PILLS = [
    "Amazon SPN Certified","Shopify Expert","Flipkart Marketplace","Walmart Commerce",
    "Google Partner","Meta Business Partner","100+ Businesses","6+ Years Experience",
    "AI-Powered Workflows","CRM Integration","Performance Marketing","24/7 Support",
    "Amazon SPN Certified","Shopify Expert","Flipkart Marketplace","Walmart Commerce",
    "Google Partner","Meta Business Partner","100+ Businesses","6+ Years Experience",
    "AI-Powered Workflows","CRM Integration","Performance Marketing","24/7 Support",
  ];

  function escSvg(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';}
  function escBadge(b){return '<div class="esc-badge esc-badge--'+b.pos+'" aria-hidden="true"><div class="esc-badge__icon esc-badge__icon--'+b.color+'">'+b.icon+'</div><div class="esc-badge__text"><strong>'+b.title+'</strong><span>'+b.sub+'</span></div></div>';}

  function escSlide(s,idx){
    var bullets=s.bullets.map(function(b){return'<li>'+b+'</li>';}).join('');
    var badges=s.badges.map(escBadge).join('');
    var stats=s.stats.map(function(st,i){
      var sep=i<s.stats.length-1?'<div class="esc-stats__divider" aria-hidden="true"></div>':'';
      return'<div class="esc-stat"><div class="esc-stat__value">'+st.value+'</div><div class="esc-stat__label">'+st.label+'</div></div>'+sep;
    }).join('');
    return'<div class="esc-slide'+(idx===0?' esc-slide--active':'')+'" data-slide="'+idx+'" role="tabpanel" id="esc-slide-'+idx+'" aria-label="'+s.eyebrow+'" aria-roledescription="slide">'+
      '<div class="esc-slide__bg" aria-hidden="true">'+
        '<div class="esc-blob" style="width:40rem;height:40rem;top:-10rem;left:-12rem;background:'+s.blobA+'"></div>'+
        '<div class="esc-blob" style="width:30rem;height:30rem;top:6rem;right:-8rem;background:'+s.blobB+'"></div>'+
      '</div>'+
      '<div class="esc-inner">'+
        '<div class="esc-content">'+
          '<div class="esc-eyebrow" aria-hidden="true"><span class="esc-eyebrow__dot"></span>'+s.eyebrow+'</div>'+
          '<h1 class="esc-h1">'+s.headline+'</h1>'+
          '<p class="esc-desc">'+s.desc+'</p>'+
          '<ul class="esc-bullets">'+bullets+'</ul>'+
          '<div class="esc-ctas">'+
            '<a href="'+s.cta1.href+'" class="esc-btn esc-btn--primary">'+s.cta1.label+escSvg('M5 12h14 m-7-7 7 7-7 7')+'</a>'+
            '<a href="'+s.cta2.href+'" class="esc-btn esc-btn--secondary">'+s.cta2.label+'</a>'+
          '</div>'+
          '<div class="esc-stats" aria-label="Key statistics">'+stats+'</div>'+
        '</div>'+
        '<div class="esc-visual" aria-hidden="true">'+
          '<div class="esc-visual__glow"></div>'+
          '<div class="esc-visual__img-wrap">'+
            '<img class="esc-visual__img" src="'+s.img+'" alt="'+s.imgAlt+'" width="1200" height="800" loading="'+(idx===0?'eager':'lazy')+'" decoding="async" fetchpriority="'+(idx===0?'high':'auto')+'"/>'+
          '</div>'+
          badges+
        '</div>'+
      '</div>'+
    '</div>';
  }

  function escBuild(){
    var total=ESC_SLIDES.length;
    var slidesHtml=ESC_SLIDES.map(escSlide).join('');
    var dotsHtml=ESC_SLIDES.map(function(s,i){
      return'<button class="esc-dot'+(i===0?' esc-dot--active':'')+'" data-idx="'+i+'" aria-label="Slide '+(i+1)+': '+s.eyebrow+'" aria-controls="esc-slide-'+i+'" role="tab" aria-selected="'+(i===0)+'"></button>';
    }).join('');
    var pillsHtml=ESC_PILLS.map(function(p){return'<span class="esc-trust__pill"><span class="esc-trust__pill-dot"></span>'+p+'</span>';}).join('');
    return'<section class="esc-hero" id="esc-hero" aria-label="Ecliptix Solutions service showcase" aria-roledescription="carousel">'+
      '<div class="esc-viewport" style="overflow:hidden;width:100%">'+
        '<div class="esc-track" id="esc-track" aria-live="polite" aria-atomic="false" style="transform:translateX(0)">'+slidesHtml+'</div>'+
      '</div>'+
      '<div class="esc-controls" role="tablist" aria-label="Carousel navigation">'+
        '<div class="esc-dots" role="presentation">'+dotsHtml+'</div>'+
        '<div class="esc-progress-wrap" aria-hidden="true"><div class="esc-progress-bar" id="esc-progress"></div></div>'+
        '<span class="esc-counter" aria-live="polite" aria-atomic="true" id="esc-counter">1 / '+total+'</span>'+
        '<div class="esc-arrows" role="presentation">'+
          '<button class="esc-arrow" id="esc-prev" aria-label="Previous slide">'+escSvg('M15 18l-6-6 6-6')+'</button>'+
          '<button class="esc-arrow" id="esc-next" aria-label="Next slide">'+escSvg('M9 18l6-6-6-6')+'</button>'+
        '</div>'+
      '</div>'+
      '<div class="esc-trust" aria-hidden="true">'+
        '<span class="esc-trust__label">Trusted for</span>'+
        '<div class="esc-trust__pills">'+pillsHtml+'</div>'+
      '</div>'+
    '</section>';
  }

  function escInit(section){
    if(!section||section.dataset.escCarouselReady==='true')return;
    section.dataset.escCarouselReady='true';
    var total=ESC_SLIDES.length;
    var rm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    var track=section.querySelector('#esc-track');
    var viewport=section.querySelector('.esc-viewport');
    var slides=Array.from(section.querySelectorAll('.esc-slide'));
    var dots=Array.from(section.querySelectorAll('.esc-dot'));
    var prog=section.querySelector('#esc-progress');
    var cnt=section.querySelector('#esc-counter');
    var prevBtn=section.querySelector('#esc-prev');
    var nextBtn=section.querySelector('#esc-next');
    var cur=0,paused=false,rafId=null,rafStart=null,moving=false,tx=0,ty=0,resizeRaf=null,autoplayId=null,resumeId=null;

    /* --- Size the track correctly so horizontal scrolling works --- */
    function sizeTrack(){
      if(!viewport||!track)return;
      var w=viewport.offsetWidth||window.innerWidth;
      /* Each slide = exactly the viewport width */
      slides.forEach(function(sl){ sl.style.width=w+'px'; });
      /* Track = total slides * slide width */
      track.style.width=(w*total)+'px';
      /* Re-apply current position without animation */
      var prev=track.style.transition;
      track.style.transition='none';
      track.style.transform='translate3d(-'+(cur*w)+'px,0,0)';
      /* Force reflow, then restore transition */
      void track.offsetWidth;
      track.style.transition=prev;
    }

    sizeTrack();
    window.addEventListener('resize',function(){
      if(resizeRaf)cancelAnimationFrame(resizeRaf);
      resizeRaf=requestAnimationFrame(function(){
        resizeRaf=null;
        sizeTrack();
      });
    },{passive:true});

    function moveTo(idx){
      if(moving)return;
      idx=((idx%total)+total)%total;
      if(idx===cur)return;
      moving=true;
      var prev=cur; cur=idx;
      var w=viewport?viewport.offsetWidth:window.innerWidth;
      if(track)track.style.transform='translate3d(-'+(cur*w)+'px,0,0)';
      slides[prev].classList.remove('esc-slide--active');
      slides[cur].classList.add('esc-slide--active');
      dots[prev].classList.remove('esc-dot--active'); dots[prev].setAttribute('aria-selected','false');
      dots[cur].classList.add('esc-dot--active');     dots[cur].setAttribute('aria-selected','true');
      if(cnt)cnt.textContent=(cur+1)+' / '+total;
      /* preload next image */
      var ni=(cur+1)%total,nim=slides[ni]&&slides[ni].querySelector('.esc-visual__img');
      if(nim&&nim.loading==='lazy')nim.loading='eager';
      window.setTimeout(function(){moving=false;},ESC_TRANS_MS+20);
      startProg();
    }

    function next(){moveTo(cur+1);} function prev(){moveTo(cur-1);}

    function startProg(){
      if(rm)return;
      if(rafId)cancelAnimationFrame(rafId);
      rafStart=performance.now();
      if(prog){prog.style.transition='none';prog.style.width='0%';}
      function tick(now){
        if(paused){rafId=requestAnimationFrame(tick);return;}
        var p=Math.min(100,((now-rafStart)/ESC_DURATION)*100);
        if(prog)prog.style.width=p+'%';
        if(p<100){rafId=requestAnimationFrame(tick);}else{next();}
      }
      rafId=requestAnimationFrame(tick);
    }

    function startAuto(){
      if(autoplayId)window.clearInterval(autoplayId);
      autoplayId=window.setInterval(function(){
        if(!paused)next();
      },ESC_DURATION);
      startProg();
    }

    function pause(){paused=true;}
    function resume(){paused=false;startProg();}
    function resumeSoon(){
      if(resumeId)window.clearTimeout(resumeId);
      resumeId=window.setTimeout(resume,6000);
    }
    /* Only pause on hover on desktop — keep running on mobile/touch */
    if(prevBtn)prevBtn.addEventListener('click',function(){pause();prev();resumeSoon();});
    if(nextBtn)nextBtn.addEventListener('click',function(){pause();next();resumeSoon();});

    dots.forEach(function(dot,i){
      dot.addEventListener('click',function(){pause();moveTo(i);resumeSoon();});
      dot.addEventListener('keydown',function(e){
        if(e.key==='ArrowRight'){next();e.preventDefault();}
        if(e.key==='ArrowLeft'){prev();e.preventDefault();}
        if(e.key==='Home'){moveTo(0);e.preventDefault();}
        if(e.key==='End'){moveTo(total-1);e.preventDefault();}
      });
    });

    section.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'){pause();next();resumeSoon();e.preventDefault();}
      if(e.key==='ArrowLeft'){pause();prev();resumeSoon();e.preventDefault();}
      if(e.key==='Escape'){pause();}
    });

    section.addEventListener('touchstart',function(e){tx=e.changedTouches[0].screenX;ty=e.changedTouches[0].screenY;},{passive:true});
    section.addEventListener('touchend',function(e){
      var dx=e.changedTouches[0].screenX-tx,dy=e.changedTouches[0].screenY-ty;
      if(Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>44){pause();dx<0?next():prev();resumeSoon();}
    },{passive:true});

    /* preload slide 1 image on init */
    var si=slides[1]&&slides[1].querySelector('.esc-visual__img');
    if(si&&si.loading==='lazy')si.loading='eager';
    startAuto();
  }

  function ensureHeroCarousel(){
    var existing=document.getElementById('esc-hero');
    if(existing){escInit(existing);return;}
    var p=window.location.pathname.replace(/\/+$/,'')||'/';
    if(p!=='/'&&p!=='/index.html'&&p!=='')return;
    var hero=document.querySelector('main > section:first-of-type');
    if(!hero||hero.id==='esc-hero')return;
    var wrap=document.createElement('div');
    wrap.innerHTML=escBuild();
    var carousel=wrap.firstElementChild;
    hero.replaceWith(carousel);
    escInit(carousel);
  }

})();

// Redesigned standalone pages must bypass the legacy client router.
document.addEventListener('click', function (event) {
  const link = event.target.closest && event.target.closest('a[href]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === '_blank') return;
  const target = new URL(link.href, location.href);
  if (target.origin === location.origin && ['/portfolio', '/about', '/contact', '/blog', '/reviews'].includes(target.pathname.replace(/\/+$/, ''))) {
    event.preventDefault();
    event.stopImmediatePropagation();
    location.assign(target.href);
  }
}, true);
