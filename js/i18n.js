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
      articlesLink: "المقالات",
      faqLink: "الأسئلة الشائعة",
      articlesPageTitle: "مقالات التداول | حاسبة FC",
      articlesPageHeading: "مقالات سوق الانتقالات",
      articlesMeta: "دليل استخدام حاسبة ضريبة EA SPORTS FC ونصائح التداول وإدارة رأس المال في سوق الانتقالات.",
      faqPageTitle: "الأسئلة الشائعة | حاسبة FC",
      faqPageHeading: "الأسئلة الشائعة حول حاسبة FC",
      faqMeta: "إجابات عن ضريبة سوق الانتقالات في EA SPORTS FC وصافي الربح وسعر التعادل وتداول عدة نسخ.",
      cookieTitle: "إعدادات الخصوصية",
      cookieMessage: "نستخدم التخزين المحلي لتفضيلات اللغة والخصوصية، وتعمل عدادات الموقع عبر مزود خدمة. لا توجد حاليًا شفرات Google Analytics أو AdSense؛ وأي تقنيات اختيارية مستقبلًا ستُحمّل بعد الموافقة.",
      cookieNecessary: "الضروري فقط",
      cookieAccept: "موافق",
      cookieSaved: "تم حفظ تفضيل ملفات الارتباط.",
      cookieStorageError: "تعذر حفظ اختيارك في هذا المتصفح. يمكنك ضبط ملفات الارتباط من إعداداته.",
      legalNav: "روابط الموقع",
      privacyLink: "سياسة الخصوصية",
      aboutLink: "من نحن",
      contactLink: "اتصل بنا",
      disclaimerLink: "إخلاء مسؤولية",
      privacyMeta: "اقرأ سياسة الخصوصية لحاسبة FC، بما في ذلك استخدام ملفات تعريف الارتباط والإعلانات الخارجية.",
      aboutMeta: "تعرّف على حاسبة FC، الأداة المجانية المستقلة لمتداولي ولاعبي EA SPORTS FC.",
      contactMeta: "تواصل مع حاسبة FC عبر البريد الإلكتروني للاستفسارات والملاحظات.",
      disclaimerMeta: "إخلاء مسؤولية حاسبة FC: أداة مستقلة غير تابعة أو معتمدة من Electronic Arts أو EA SPORTS.",
      privacyPageTitle: "سياسة الخصوصية | حاسبة FC",
      aboutPageTitle: "من نحن | حاسبة FC",
      contactPageTitle: "اتصل بنا | حاسبة FC",
      disclaimerPageTitle: "إخلاء مسؤولية | حاسبة FC",
      aboutOgTitle: "من نحن | حاسبة FC",
      contactOgTitle: "اتصل بنا | حاسبة FC",
      privacyOgTitle: "سياسة الخصوصية | حاسبة FC",
      disclaimerOgTitle: "إخلاء مسؤولية | حاسبة FC",
      backToCalculator: "العودة إلى الحاسبة",
      copyright: "أداة مجتمعية مستقلة غير تابعة لـ EA SPORTS FC.",
      contactIntro: "يسعدنا استقبال الاستفسارات والملاحظات عبر البريد الإلكتروني أو النموذج أدناه. عند إرسال النموذج سيفتح تطبيق البريد لديك لإكمال الرسالة.",
      contactLinkText: "مراسلة @qii96_ على X",
      privacyHeadingOne: "المعلومات التي نتعامل معها",
      privacyTextOne: "الحاسبة تنفذ العمليات الحسابية في متصفحك ولا تطلب اسمك أو كلمة مرورك أو بيانات حساب EA. قد يخزن المتصفح تفضيل اللغة واختيار الموافقة على ملفات الارتباط، كما تُستخدم خدمة عدادات الموقع لقياس الزيارات والاتصال الحالي. لا تدخل معلومات شخصية أو سرية في حقول الأسعار.",
      privacyHeadingTwo: "ملفات تعريف الارتباط والتخزين المحلي",
      privacyTextTwo: "قد يستخدم الموقع التخزين المحلي الضروري لحفظ اللغة واختيارك في بانر الخصوصية، كما قد تستخدم الخدمات الخارجية ملفات ارتباط أو تقنيات مشابهة. عند تفعيل الإعلانات مستقبلًا، قد تستخدم Google AdSense وشبكات إعلانية تابعة لجهات خارجية ملفات ارتباط لعرض الإعلانات وقياسها أو تخصيصها وفق موافقتك وإعداداتك. يمكنك اختيار «الضروري فقط» من البانر، وإدارة خيارات الإعلانات المخصصة عبر مركز إعلانات Google. قد يؤدي تعطيل بعض التقنيات إلى الحد من ميزات الخدمات الخارجية.",
      googleAdSettings: "مركز إعلانات Google",
      privacyHeadingThree: "Google Analytics والجهات الخارجية",
      privacyTextThree: "لا يتضمن الموقع حاليًا شفرة Google Analytics. إذا أضيفت تحليلات مستقبلًا فسيُحدّث هذا الإشعار، وتُحمّل أدوات التحليلات غير الضرورية بعد الحصول على الموافقة حيثما يلزم. تستخدم عدادات الزيارات والاتصال خدمة مستضافة على Cloudflare؛ وقد يعالج مزود الخدمة بيانات تقنية مثل عنوان IP لتقديم الخدمة، وتخضع المعالجة لسياساته. لا نبيع البيانات الشخصية.",
      privacyHeadingFour: "حقوقك ومدة الاحتفاظ",
      privacyTextFour: "يمكنك حذف بيانات التخزين المحلي وملفات الارتباط من إعدادات المتصفح، كما يمكنك رفض التقنيات غير الضرورية عبر البانر. بحسب موقعك والقوانين المنطبقة، قد تشمل حقوقك طلب الوصول إلى بياناتك أو تصحيحها أو حذفها، والاعتراض على بعض أوجه المعالجة أو سحب الموافقة. قد تحتفظ خدمات العدادات ببيانات مجمعة أو معرفات لازمة للتشغيل وفق إعداداتها وسياسة مزودها. يمكنك تقديم طلب متعلق بالخصوصية عبر صفحة اتصل بنا، وسنتعامل معه وفق المتطلبات المنطبقة.",
      privacyHeadingFive: "تحديثات السياسة",
      privacyTextFive: "قد نحدّث هذه السياسة عند تغير الموقع أو الخدمات المستخدمة. ستُنشر النسخة المعدلة في هذه الصفحة؛ راجع تاريخ تحديثها عند العودة. لا يشكل هذا النص ضمانًا بأن مزودًا خارجيًا لن يغيّر ممارساته، لذا راجع إشعاراته وإعداداتك مباشرة.",
      aboutHeadingOne: "من أنا",
      aboutTextOne: "حاسبة FC مشروع يديره صاحب الموقع كمبادرة مجتمعية مستقلة للاعبي EA SPORTS FC. يركز الموقع على أداة مجانية ومباشرة تساعد المستخدم على إجراء الحسابات الأساسية لصفقات سوق الانتقالات، ولا يدّعي تمثيل شركة اللعبة أو الوصول إلى بياناتها.",
      aboutHeadingTwo: "هدف الموقع",
      aboutTextTwo: "هدفنا توضيح أثر ضريبة البيع وتسهيل تقدير صافي الربح والخسارة وسعر الخروج دون خسارة، سواء كنت تحسب صفقة واحدة أو عدة نسخ. نسعى إلى عرض المعلومات بلغة واضحة وبواجهة عربية وإنجليزية سهلة الاستخدام. لا يتصل الموقع بسوق اللعبة ولا ينفذ صفقات نيابة عن المستخدم.",
      aboutHeadingThree: "أداة مستقلة ومجانية",
      aboutTextThree: "الحاسبة مجانية للاستخدام، وتُجرى الحسابات اعتمادًا على المدخلات التي تكتبها. النتائج تقديرية ولا تمثل نصيحة مالية أو توصية بشراء بطاقة. EA SPORTS FC وEA SPORTS علامات تجارية لأصحابها، وهذا الموقع غير تابع لـ EA ولا معتمد أو مدعوم منها.",
      contactHeadingOne: "تواصل معنا",
      contactFormName: "الاسم",
      contactFormEmail: "بريدك الإلكتروني",
      contactFormMessage: "رسالتك",
      contactFormSubmit: "فتح رسالة البريد",
      contactFormHint: "سيُفتح تطبيق البريد لديك لإرسال الرسالة. استبدل عنوان البريد المؤقت بعنوانك قبل نشر الموقع.",
      contactEmailPlaceholderNotice: "يرجى استبدال YOUR_EMAIL@example.com ببريدك قبل نشر الصفحة.",
      contactEmailLabel: "البريد الإلكتروني",
      disclaimerHeadingOne: "أداة مستقلة",
      disclaimerTextOne: "حاسبة FC مشروع مستقل من المعجبين والمجتمع. ليست تابعة لشركة Electronic Arts، ولا معتمدة أو مدعومة أو برعاية EA SPORTS.",
      disclaimerHeadingTwo: "العلامات التجارية والدقة",
      disclaimerTextTwo: "EA SPORTS وEA SPORTS FC والعلامات ذات الصلة ملك لأصحابها. تُقدّم هذه الحاسبة لأغراض معلوماتية فقط، دون ضمان لدقة النتائج أو استمرار توفر الخدمة. تحقّق من الأسعار والقواعد داخل اللعبة قبل اتخاذ قرارات التداول.",
      disclaimerHeadingThree: "لا نصيحة مالية ولا ضمان",
      disclaimerTextThree: "الأرقام المعروضة تقديرية وتعتمد على الأسعار التي تدخلها وافتراض ضريبة 5%. الأسعار والسيولة وقواعد اللعبة قد تتغير، ولا نضمن دقة النتائج أو توفر الخدمة أو تنفيذ أي صفقة. استخدم الأداة للمعلومات والحساب فقط، واتخذ قراراتك على مسؤوليتك."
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
      articlesLink: "Articles",
      faqLink: "Frequently asked questions",
      articlesPageTitle: "Articles | FC Calculator",
      articlesPageHeading: "EA SPORTS FC Transfer Market articles",
      articlesMeta: "A practical guide to EA SPORTS FC tax calculations, Transfer Market trading, and managing your coins.",
      faqPageTitle: "Frequently asked questions | FC Calculator",
      faqPageHeading: "FC Calculator frequently asked questions",
      faqMeta: "Answers about EA SPORTS FC Transfer Market tax, net profit, break-even prices, and trading multiple player copies.",
      cookieTitle: "Privacy choices",
      cookieMessage: "Local storage keeps your language and privacy choices, and site counters run through a service provider. Google Analytics and AdSense code are not currently installed; future optional technologies will load only after consent.",
      cookieNecessary: "Necessary only",
      cookieAccept: "Accept",
      cookieSaved: "Your cookie preference has been saved.",
      cookieStorageError: "This browser could not save your choice. You can manage cookies in its settings.",
      legalNav: "Site links",
      privacyLink: "Privacy Policy",
      aboutLink: "About Us",
      contactLink: "Contact Us",
      disclaimerLink: "Disclaimer",
      privacyMeta: "Read the FC Calculator Privacy Policy, including information about cookies and third-party advertising.",
      aboutMeta: "Learn about FC Calculator, a free independent tool for EA SPORTS FC traders and players.",
      contactMeta: "Contact FC Calculator by email with questions or feedback.",
      disclaimerMeta: "FC Calculator disclaimer: an independent tool not affiliated with or endorsed by Electronic Arts or EA SPORTS.",
      privacyPageTitle: "Privacy Policy | FC Calculator",
      aboutPageTitle: "About Us | FC Calculator",
      contactPageTitle: "Contact Us | FC Calculator",
      disclaimerPageTitle: "Disclaimer | FC Calculator",
      aboutOgTitle: "About Us | FC Calculator",
      contactOgTitle: "Contact Us | FC Calculator",
      privacyOgTitle: "Privacy Policy | FC Calculator",
      disclaimerOgTitle: "Disclaimer | FC Calculator",
      backToCalculator: "Back to calculator",
      copyright: "An independent community tool, not affiliated with EA SPORTS FC.",
      contactIntro: "Questions and feedback are welcome by email or through the form below. Submitting the form opens your email application so you can send the message.",
      contactLinkText: "Message @qii96_ on X",
      privacyHeadingOne: "Information we handle",
      privacyTextOne: "The calculator performs calculations in your browser and does not ask for your name, password, or EA account details. Your browser may store your language and cookie-choice preferences. Website counters use a hosted service to measure visits and current presence. Do not enter personal or confidential information in the price fields.",
      privacyHeadingTwo: "Cookies and local storage",
      privacyTextTwo: "The site may use essential local storage to remember your language and privacy-banner choice; external services may use cookies or similar technologies. If advertising is enabled in the future, Google AdSense and third-party advertising networks may use cookies to serve, measure, or personalize ads according to your consent and settings. Choose “Necessary only” in the banner, and manage personalized advertising through Google Ad Settings. Disabling some technologies may limit third-party features.",
      googleAdSettings: "Google My Ad Center",
      privacyHeadingThree: "Google Analytics and third parties",
      privacyTextThree: "The site does not currently include Google Analytics code. If analytics are added later, this notice will be updated and non-essential analytics will be loaded after consent where required. Visitor and presence counters use a service hosted on Cloudflare; the provider may process technical data such as IP addresses to deliver the service, subject to its policies. We do not sell personal data.",
      privacyHeadingFour: "Your choices and retention",
      privacyTextFour: "You can clear local storage and cookies through your browser settings and reject non-essential technologies using the banner. Depending on your location and applicable law, your rights may include requesting access to, correction of, or deletion of your data, objecting to certain processing, or withdrawing consent. Counter services may retain aggregated data or identifiers needed to operate, according to their configuration and provider policy. You may submit a privacy request through the Contact Us page, and we will handle it under applicable requirements.",
      privacyHeadingFive: "Policy updates",
      privacyTextFive: "We may update this policy when the site or its services change. Revisions will be posted here; please review it when you return. This notice cannot guarantee that an external provider will not change its practices, so review its notices and settings directly.",
      aboutHeadingOne: "Who I am",
      aboutTextOne: "FC Calculator is an independent community project maintained by the site owner for EA SPORTS FC players. It focuses on a free, straightforward tool for basic Transfer Market calculations and does not represent the game publisher or access its data.",
      aboutHeadingTwo: "The purpose of this site",
      aboutTextTwo: "Our aim is to explain the effect of sale tax and make it easier to estimate net profit, loss, and an exit price without a loss, whether you are calculating one item or several copies. We want the information to be clear and the Arabic and English interface easy to use. The site does not connect to the in-game market or place trades for users.",
      aboutHeadingThree: "Free and independent",
      aboutTextThree: "The calculator is free to use and works from the values you enter. Results are estimates, not financial advice or a recommendation to buy a card. EA SPORTS FC and EA SPORTS are trademarks of their respective owners; this website is not affiliated with, endorsed by, or supported by EA.",
      contactHeadingOne: "Get in touch",
      contactFormName: "Your name",
      contactFormEmail: "Your email",
      contactFormMessage: "Your message",
      contactFormSubmit: "Open email draft",
      contactFormHint: "Your email application will open to send the message. Replace the temporary email address with yours before publishing.",
      contactEmailPlaceholderNotice: "Replace YOUR_EMAIL@example.com with your email address before publishing.",
      contactEmailLabel: "Email",
      disclaimerHeadingOne: "Independent tool",
      disclaimerTextOne: "FC Calculator is an independent fan and community project. It is not affiliated with, endorsed by, sponsored by, or supported by Electronic Arts or EA SPORTS.",
      disclaimerHeadingTwo: "Trademarks and accuracy",
      disclaimerTextTwo: "EA SPORTS, EA SPORTS FC, and related marks are the property of their respective owners. This calculator is provided for informational purposes only, without guarantees as to accuracy or availability. Verify prices and rules in-game before making trading decisions.",
      disclaimerHeadingThree: "No financial advice or guarantee",
      disclaimerTextThree: "Displayed figures are estimates based on your inputs and an assumed 5% tax. Prices, liquidity, and game rules can change; we do not guarantee accuracy, availability, or that a trade can be completed. Use this tool for information and arithmetic only, and make decisions at your own discretion."
    }
  };

  let language = "ar";
  const requestedLanguage = new URLSearchParams(global.location.search).get("lang");
  if (requestedLanguage === "ar" || requestedLanguage === "en") {
    language = requestedLanguage;
  }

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

  if (!requestedLanguage) {
    try {
      const savedLanguage = global.localStorage.getItem("fc-language");
      if (savedLanguage === "en" || savedLanguage === "ar") {
        language = savedLanguage;
      }
    } catch (error) {
      console.warn("Unable to read language preference:", error);
    }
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
