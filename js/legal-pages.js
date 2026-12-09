/* Purpose: render translated content for the static legal and information pages. */

(function () {
  const pageContent = {
    privacy: {
      title: "privacyLink",
      sections: [
        ["privacyHeadingOne", "privacyTextOne"],
        ["privacyHeadingTwo", "privacyTextTwo"],
        ["privacyHeadingThree", "privacyTextThree"],
        ["privacyHeadingFour", "privacyTextFour"]
      ]
    },
    about: {
      title: "aboutLink",
      sections: [
        ["aboutHeadingOne", "aboutTextOne"],
        ["aboutHeadingTwo", "aboutTextTwo"]
      ]
    },
    contact: {
      title: "contactLink",
      sections: [
        ["contactHeadingOne", "contactIntro"]
      ],
      contactLink: true
    },
    disclaimer: {
      title: "disclaimerLink",
      sections: [
        ["disclaimerHeadingOne", "disclaimerTextOne"],
        ["disclaimerHeadingTwo", "disclaimerTextTwo"]
      ]
    }
  };

  const pageName = document.body.dataset.legalPage;
  const content = pageContent[pageName];
  if (!content) {
    return;
  }

  const heading = document.querySelector("[data-legal-title]");
  const sectionContainer = document.querySelector("[data-legal-sections]");

  function renderLegalContent() {
    heading.textContent = window.FC_I18N.t(content.title);
    sectionContainer.replaceChildren();

    content.sections.forEach(function (section) {
      const sectionElement = document.createElement("section");
      sectionElement.className = "legal-section";

      const sectionHeading = document.createElement("h2");
      sectionHeading.textContent = window.FC_I18N.t(section[0]);
      const paragraph = document.createElement("p");
      paragraph.textContent = window.FC_I18N.t(section[1]);
      sectionElement.append(sectionHeading, paragraph);

      if (content.contactLink) {
        const link = document.createElement("a");
        link.className = "legal-contact-link";
        link.href = "https://x.com/qii96_";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = window.FC_I18N.t("contactLinkText");
        sectionElement.append(link);
      }

      sectionContainer.append(sectionElement);
    });
  }

  renderLegalContent();
  document.addEventListener("fc:languagechange", renderLegalContent);
})();
