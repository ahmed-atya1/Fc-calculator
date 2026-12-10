/* Purpose: optional ad slots, navigation, collapsible content, privacy, and SEO URLs. */

(function (global) {
  const config = global.FC || {};
  const strings = function (key) {
    return global.FC_I18N ? global.FC_I18N.t(key) : key;
  };

  function initializeAdSlots() {
    if (config.SHOW_AD_SLOTS !== true) {
      return;
    }

    const calculator = document.querySelector(".calculator-wrap");
    const bannerTemplate = document.getElementById("ad-banner-template");
    const sidebarTemplate = document.getElementById("ad-sidebar-template");
    if (!calculator || !bannerTemplate || !sidebarTemplate) {
      return;
    }

    const form = calculator.querySelector(".form-panel");
    const results = calculator.querySelector(".results-column");
    const banner = bannerTemplate.content.firstElementChild.cloneNode(true);
    const sidebar = sidebarTemplate.content.firstElementChild.cloneNode(true);

    calculator.before(banner);
    form.after(sidebar);
    calculator.classList.add("has-ad-slots");
  }

  function updateLanguageLinks(language) {
    const current = new URL(global.location.href);
    const pathname = current.pathname === "/index.html" ? "/" : current.pathname;
    const canonicalUrl = new URL(pathname, current.origin);
    if (language === "en") {
      canonicalUrl.searchParams.set("lang", "en");
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    const arabicAlternate = document.querySelector('link[rel="alternate"][hreflang="ar"]');
    const englishAlternate = document.querySelector('link[rel="alternate"][hreflang="en"]');
    const defaultAlternate = document.querySelector('link[rel="alternate"][hreflang="x-default"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    const ogLocale = document.querySelector('meta[property="og:locale"]');

    if (canonical) {
      canonical.href = canonicalUrl.href;
    }
    if (arabicAlternate) {
      arabicAlternate.href = new URL(pathname, current.origin).href;
    }
    if (englishAlternate) {
      const englishUrl = new URL(pathname, current.origin);
      englishUrl.searchParams.set("lang", "en");
      englishAlternate.href = englishUrl.href;
    }
    if (defaultAlternate) {
      defaultAlternate.href = new URL(pathname, current.origin).href;
    }
    if (ogUrl) {
      ogUrl.content = canonicalUrl.href;
    }
    if (ogLocale) {
      ogLocale.content = language === "ar" ? "ar_SA" : "en_US";
    }

    document.querySelectorAll('a[href]').forEach(function (anchor) {
      const target = new URL(anchor.getAttribute("href"), global.location.href);
      if (target.origin !== current.origin) {
        return;
      }
      target.search = "";
      if (language === "en") {
        target.searchParams.set("lang", "en");
      }
      anchor.href = target.pathname + target.search + target.hash;
    });

    const pageTitle = document.querySelector('meta[property="og:title"]');
    if (pageTitle) {
      pageTitle.content = document.title;
    }
    global.history.replaceState(null, "", canonicalUrl.pathname + canonicalUrl.search + current.hash);
  }

  function updateFaqSchema(language) {
    const wrapper = document.querySelector('.localized-content[lang="' + language + '"]');
    const schema = document.getElementById("faq-schema");
    if (!wrapper || !schema) {
      return;
    }

    const questions = Array.from(wrapper.querySelectorAll(".faq-item")).map(function (item) {
      return {
        "@type": "Question",
        name: item.querySelector("h3").textContent.trim(),
        acceptedAnswer: {
          "@type": "Answer",
          text: item.querySelector("p").textContent.trim()
        }
      };
    });
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: language,
      mainEntity: questions
    });
  }

  function initializeCookieBanner() {
    const banner = document.getElementById("cookie-banner");
    if (!banner) {
      return;
    }

    try {
      if (global.localStorage.getItem("fc-cookie-consent")) {
        return;
      }
    } catch (error) {
      console.warn("Unable to read cookie preference:", error);
    }
    banner.hidden = false;

    banner.addEventListener("click", function (event) {
      const button = event.target.closest("[data-cookie-choice]");
      if (!button) {
        return;
      }
      try {
        global.localStorage.setItem("fc-cookie-consent", button.dataset.cookieChoice);
        banner.hidden = true;
      } catch (error) {
        console.warn("Unable to save cookie preference:", error);
        const status = document.getElementById("cookie-status");
        if (status) {
          status.textContent = strings("cookieStorageError");
        }
      }
    });
  }

  function initializeTipAccordions() {
    document.querySelectorAll(".trading-tips li").forEach(function (item, index) {
      const heading = item.querySelector("h3");
      const paragraph = item.querySelector("p");
      const languageContent = item.closest(".localized-content");
      if (!heading || !paragraph || !languageContent) {
        throw new Error("A trading tip is missing its heading, text, or language.");
      }

      const details = document.createElement("details");
      details.className = "tip-detail";
      details.id = "tip-" + languageContent.lang + "-" + (index + 1);
      const summary = document.createElement("summary");
      summary.append(heading);
      details.append(summary, paragraph);
      item.replaceChildren(details);
    });
  }

  function initializeContactForm() {
    document.addEventListener("submit", function (event) {
      const form = event.target.closest("#contact-form");
      if (!form) {
        return;
      }
      event.preventDefault();

      const email = config.CONTACT_EMAIL || "YOUR_EMAIL@example.com";
      const status = form.querySelector(".contact-form-status");
      if (email === "YOUR_EMAIL@example.com") {
        status.textContent = strings("contactEmailPlaceholderNotice");
        return;
      }

      const values = new FormData(form);
      const subject = "FC Calculator contact: " + values.get("name");
      const body = [
        "Name: " + values.get("name"),
        "Email: " + values.get("email"),
        "",
        String(values.get("message"))
      ].join("\n");
      global.location.href = "mailto:" + email
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(body);
    });
  }

  initializeAdSlots();
  initializeCookieBanner();
  initializeTipAccordions();
  initializeContactForm();

  document.addEventListener("fc:languagechange", function (event) {
    const language = event.detail.language;
    updateLanguageLinks(language);
    updateFaqSchema(language);
  });
})(window);
