/* Purpose: Arabic and English UI strings and language switching. */

(function (global) {
  const translations = {
    ar: {
      siteTitle: "حاسبة FC",
      metaDescription: "حاسبة ضريبة سوق الانتقالات في EA SPORTS FC لحساب الربح والخسارة وسعر التعادل.",
      brand: "حاسبة FC",
      logoAlt: "شعار حاسبة FC",
      formTitle: "بيانات العملية",
      adSlot1: "مساحة إعلانية 1",
      adSlot2: "مساحة إعلانية 2",
      adSlot3: "مساحة إعلانية 3",
      adSlotsLabel: "مساحات إعلانية",
      switchLanguage: "تغيير اللغة إلى الإنجليزية",
      buyPriceLabel: "سعر الشراء (للاعب الواحد)",
      sellPriceLabel: "سعر البيع (للاعب الواحد)",
      zero: "0",
      decreaseBuy: "إنقاص سعر الشراء",
      increaseBuy: "زيادة سعر الشراء",
      decreaseSell: "إنقاص سعر البيع",
      increaseSell: "زيادة سعر البيع",
      playersLabel: "عدد اللاعبين من نفس النسخة",
      decrease: "إنقاص",
      increase: "زيادة",
      quickChoices: "اختيارات سريعة",
      capitalLabel: "رأس المال (المتاح أو المطلوب)",
      capitalTotal: "إجمالي رأس المال",
      decreaseCapital: "إنقاص رأس المال",
      increaseCapital: "زيادة رأس المال",
      reset: "إعادة تعيين",
      resultsLabel: "نتائج الحساب",
      netProfit: "صافي الربح",
      coinAlt: "كوينز",
      profitPerPlayer: "الربح للنسخة الواحدة بعد الضريبة",
      profitRate: "نسبة الربح",
      totalCoins: "إجمالي الكوينز",
      breakEven: "أقل سعر للخروج بدون خسارة",
      totalLoss: "إجمالي الخسارة",
      lossPerPlayer: "الخسارة للنسخة الواحدة بعد الضريبة",
      lossRate: "نسبة الخسارة",
      onlineCounter: "عدد المتصلين الآن",
      onlineNow: "متصل",
      visitorCounter: "إجمالي زوار الموقع",
      visitorCount: "الزوار",
      loading: "جارٍ التحميل",
      unavailable: "غير متاح",
      disabled: "غير مفعّل",
      legalNav: "روابط الموقع",
      privacyLink: "سياسة الخصوصية",
      aboutLink: "من نحن",
      contactLink: "اتصل بنا",
      disclaimerLink: "إخلاء مسؤولية",
      privacyMeta: "اقرأ سياسة الخصوصية لحاسبة FC، بما في ذلك استخدام ملفات تعريف الارتباط والإعلانات الخارجية.",
      aboutMeta: "تعرّف على حاسبة FC، الأداة المجانية المستقلة لمتداولي ولاعبي EA SPORTS FC.",
      contactMeta: "تواصل مع فريق حاسبة FC عبر حساب X الرسمي للملاحظات والاستفسارات.",
      disclaimerMeta: "إخلاء مسؤولية حاسبة FC: أداة مستقلة غير تابعة أو معتمدة من Electronic Arts أو EA SPORTS.",
      backToCalculator: "العودة إلى الحاسبة",
      copyright: "أداة مجتمعية مستقلة للاعبي EA SPORTS FC.",
      contactIntro: "للاستفسارات أو الملاحظات، تواصل معنا عبر حساب X التالي:",
      contactLinkText: "مراسلة @qii96_ على X",
      privacyHeadingOne: "المعلومات التي نجمعها",
      privacyTextOne: "الحاسبة تعمل في متصفحك ولا تطلب اسمك أو بيانات حساب EA. قد تُستخدم مساحة التخزين المحلي لحفظ تفضيل اللغة، وقيمة مؤقتة لعداد الزوار، ومعرّف عشوائي لعداد المتصلين.",
      privacyHeadingTwo: "ملفات تعريف الارتباط والإعلانات",
      privacyTextTwo: "قد يستخدم هذا الموقع ملفات تعريف الارتباط أو تقنيات مشابهة لتشغيل الموقع وقياس الاستخدام. إذا عُرضت إعلانات، فقد تستخدم Google AdSense وشبكات إعلانية خارجية ملفات تعريف الارتباط لعرض إعلانات ملائمة وقياسها، وفق سياساتهم وإعداداتك. راجع إعدادات Google للإعلانات لمعرفة خيارات تخصيص الإعلانات أو تعطيلها.",
      privacyHeadingThree: "التحليلات والجهات الخارجية",
      privacyTextThree: "لإحصاء الزوار الفريدين، يُحوّل عنوان IP إلى بصمة مشفّرة ولا يُحفظ العنوان الخام في قاعدة العداد. ويستخدم عداد المتصلين معرّف جلسة عشوائيًا، ويستبعد الجلسات غير النشطة من العدد الحالي. لا نبيع البيانات الشخصية، وتخضع الخدمات الخارجية لسياسات مزوّديها.",
      privacyHeadingFour: "التغييرات والتواصل",
      privacyTextFour: "قد نحدّث هذه السياسة عند الحاجة، وسيُنشر التحديث في هذه الصفحة. للتواصل بشأن الخصوصية استخدم صفحة اتصل بنا.",
      aboutHeadingOne: "أداة مجانية للاعبين",
      aboutTextOne: "حاسبة FC أداة مجتمعية مجانية تساعد لاعبي ومتداولي EA SPORTS FC على تقدير أثر ضريبة سوق الانتقالات ومقارنة أسعار الشراء والبيع.",
      aboutHeadingTwo: "هدفنا",
      aboutTextTwo: "نهدف إلى جعل حساب صافي العائد، نقطة التعادل، والصفقات متعددة النسخ أسهل. النتائج تقديرية ولا تتصل بحساب اللعبة أو بسوق EA.",
      contactHeadingOne: "تواصل معنا",
      disclaimerHeadingOne: "أداة مستقلة",
      disclaimerTextOne: "حاسبة FC مشروع مستقل من المعجبين والمجتمع. ليست تابعة لشركة Electronic Arts، ولا معتمدة أو مدعومة أو برعاية EA SPORTS.",
      disclaimerHeadingTwo: "العلامات التجارية والدقة",
      disclaimerTextTwo: "EA SPORTS وEA SPORTS FC والعلامات ذات الصلة ملك لأصحابها. تُقدّم هذه الحاسبة لأغراض معلوماتية فقط، دون ضمان لدقة النتائج أو استمرار توفر الخدمة. تحقّق من الأسعار والقواعد داخل اللعبة قبل اتخاذ قرارات التداول."
    },
    en: {
      siteTitle: "FC Calculator",
      metaDescription: "An EA SPORTS FC Transfer Market tax calculator for estimating profit, loss, and break-even prices.",
      brand: "FC Calculator",
      logoAlt: "FC Calculator logo",
      formTitle: "Trade details",
      adSlot1: "Advertisement 1",
      adSlot2: "Advertisement 2",
      adSlot3: "Advertisement 3",
      adSlotsLabel: "Ad spaces",
      switchLanguage: "Switch language to Arabic",
      buyPriceLabel: "Buy price (per player)",
      sellPriceLabel: "Sell price (per player)",
      zero: "0",
      decreaseBuy: "Decrease buy price",
      increaseBuy: "Increase buy price",
      decreaseSell: "Decrease sell price",
      increaseSell: "Increase sell price",
      playersLabel: "Number of players of the same version",
      decrease: "Decrease",
      increase: "Increase",
      quickChoices: "Quick quantity choices",
      capitalLabel: "Capital (available or required)",
      capitalTotal: "Total capital",
      decreaseCapital: "Decrease capital",
      increaseCapital: "Increase capital",
      reset: "Reset",
      resultsLabel: "Calculation results",
      netProfit: "Net profit",
      coinAlt: "Coins",
      profitPerPlayer: "Profit per player after tax",
      profitRate: "Profit percentage",
      totalCoins: "Total coins",
      breakEven: "Minimum sell price to exit without a loss",
      totalLoss: "Total loss",
      lossPerPlayer: "Loss per player after tax",
      lossRate: "Loss percentage",
      onlineCounter: "Number of people online now",
      onlineNow: "Online",
      visitorCounter: "Total website visitors",
      visitorCount: "Visitors",
      loading: "Loading",
      unavailable: "Unavailable",
      disabled: "Not enabled",
      legalNav: "Site links",
      privacyLink: "Privacy Policy",
      aboutLink: "About Us",
      contactLink: "Contact Us",
      disclaimerLink: "Disclaimer",
      privacyMeta: "Read the FC Calculator Privacy Policy, including information about cookies and third-party advertising.",
      aboutMeta: "Learn about FC Calculator, a free independent tool for EA SPORTS FC traders and players.",
      contactMeta: "Contact FC Calculator through its X account with questions or feedback.",
      disclaimerMeta: "FC Calculator disclaimer: an independent tool not affiliated with or endorsed by Electronic Arts or EA SPORTS.",
      backToCalculator: "Back to calculator",
      copyright: "An independent community tool for EA SPORTS FC players.",
      contactIntro: "For questions or feedback, contact us through this X account:",
      contactLinkText: "Message @qii96_ on X",
      privacyHeadingOne: "Information we collect",
      privacyTextOne: "The calculator runs in your browser and does not ask for your name or EA account details. Local storage may remember your language preference, cache the visitor count, and hold a random identifier for the online counter.",
      privacyHeadingTwo: "Cookies and advertising",
      privacyTextTwo: "This website may use cookies or similar technologies to operate and measure the site. If ads are displayed, Google AdSense and third-party advertising networks may use cookies to serve and measure relevant ads, subject to their policies and your settings. Review Google's ad settings to learn about ad personalization choices or opt-outs.",
      privacyHeadingThree: "Analytics and third parties",
      privacyTextThree: "To count unique visitors, an IP address is converted into a keyed hash; the raw address is not stored in the counter database. The online counter uses a random session identifier and excludes inactive sessions from its current count. We do not sell personal data, and external services are governed by their providers' policies.",
      privacyHeadingFour: "Updates and contact",
      privacyTextFour: "We may update this policy when necessary; changes will be posted on this page. For privacy questions, use the Contact Us page.",
      aboutHeadingOne: "A free tool for players",
      aboutTextOne: "FC Calculator is a free community tool that helps EA SPORTS FC players and traders estimate the Transfer Market tax and compare buy and sell prices.",
      aboutHeadingTwo: "Our purpose",
      aboutTextTwo: "We aim to make it easier to estimate net proceeds, break-even prices, and trades involving multiple copies. Results are estimates and are not connected to your game account or EA's market.",
      contactHeadingOne: "Get in touch",
      disclaimerHeadingOne: "Independent tool",
      disclaimerTextOne: "FC Calculator is an independent fan and community project. It is not affiliated with, endorsed by, sponsored by, or supported by Electronic Arts or EA SPORTS.",
      disclaimerHeadingTwo: "Trademarks and accuracy",
      disclaimerTextTwo: "EA SPORTS, EA SPORTS FC, and related marks are the property of their respective owners. This calculator is provided for informational purposes only, without guarantees as to accuracy or availability. Verify prices and rules in-game before making trading decisions."
    }
  };

  let language = "ar";

  function applyTranslations() {
    const strings = translations[language];
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const key = element.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(strings, key)) {
        element.textContent = strings[key];
      }
    });

    ["aria-label", "placeholder", "alt"].forEach(function (attribute) {
      document.querySelectorAll("[data-i18n-" + attribute + "]").forEach(function (element) {
        const key = element.getAttribute("data-i18n-" + attribute);
        if (Object.prototype.hasOwnProperty.call(strings, key)) {
          element.setAttribute(attribute, strings[key]);
        }
      });
    });

    document.querySelectorAll("[data-i18n-content]").forEach(function (element) {
      const key = element.dataset.i18nContent;
      if (Object.prototype.hasOwnProperty.call(strings, key)) {
        element.setAttribute("content", strings[key]);
      }
    });

    document.querySelectorAll("[data-language-option]").forEach(function (option) {
      const isCurrent = option.dataset.languageOption === language;
      option.classList.toggle("is-current", isCurrent);
      option.setAttribute("aria-current", isCurrent ? "true" : "false");
    });

    const switchButton = document.getElementById("language-switch");
    if (switchButton) {
      switchButton.setAttribute("aria-label", strings.switchLanguage);
    }

    const titleKey = document.body.dataset.documentTitle;
    if (titleKey && strings[titleKey]) {
      document.title = strings.siteTitle + " | " + strings[titleKey];
    } else {
      document.title = strings.siteTitle;
    }

    document.dispatchEvent(new CustomEvent("fc:languagechange", { detail: { language: language } }));
  }

  function setLanguage(nextLanguage) {
    if (!Object.prototype.hasOwnProperty.call(translations, nextLanguage)) {
      return;
    }
    language = nextLanguage;
    try {
      global.localStorage.setItem("fc-language", language);
    } catch (error) {
      console.warn("Unable to save language preference:", error);
    }
    applyTranslations();
  }

  try {
    const savedLanguage = global.localStorage.getItem("fc-language");
    if (savedLanguage === "en" || savedLanguage === "ar") {
      language = savedLanguage;
    }
  } catch (error) {
    console.warn("Unable to read language preference:", error);
  }

  global.FC_I18N = {
    get language() {
      return language;
    },
    t: function (key) {
      return translations[language][key] || key;
    },
    setLanguage: setLanguage
  };

  document.addEventListener("DOMContentLoaded", function () {
    const switchButton = document.getElementById("language-switch");
    if (switchButton) {
      switchButton.addEventListener("click", function () {
        setLanguage(language === "ar" ? "en" : "ar");
      });
    }
    applyTranslations();
  });
})(window);
