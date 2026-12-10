/* Purpose: render translated content for the static legal and information pages. */

(function () {
  const pageContent = {
    privacy: {
      title: "privacyLink",
      sections: [
        ["privacyHeadingOne", "privacyTextOne"],
        ["privacyHeadingTwo", "privacyTextTwo"],
        ["privacyHeadingThree", "privacyTextThree"],
        ["privacyHeadingFour", "privacyTextFour"],
        ["privacyHeadingFive", "privacyTextFive"]
      ]
    },
    about: {
      title: "aboutLink",
      sections: [
        ["aboutHeadingOne", "aboutTextOne"],
        ["aboutHeadingTwo", "aboutTextTwo"],
        ["aboutHeadingThree", "aboutTextThree"]
      ]
    },
    contact: {
      title: "contactLink",
      contactLinks: true
    },
    disclaimer: {
      title: "disclaimerLink",
      sections: [
        ["disclaimerHeadingOne", "disclaimerTextOne"],
        ["disclaimerHeadingTwo", "disclaimerTextTwo"],
        ["disclaimerHeadingThree", "disclaimerTextThree"]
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

    if (content.contactLinks) {
      const list = document.createElement("ul");
      list.className = "contact-links";

      const emailItem = document.createElement("li");
      const emailAddress = window.FC && window.FC.CONTACT_EMAIL
        ? window.FC.CONTACT_EMAIL
        : "benattieh@gmail.com";
      const emailLabel = document.createElement("span");
      emailLabel.textContent = window.FC_I18N.t("contactEmailLabel") + ": ";
      const emailLink = document.createElement("a");
      emailLink.className = "legal-contact-link";
      emailLink.href = "mailto:" + emailAddress;
      emailLink.textContent = emailAddress;
      emailItem.append(emailLabel, emailLink);

      const xItem = document.createElement("li");
      const xLabel = document.createElement("span");
      xLabel.textContent = window.FC_I18N.t("contactXLabel") + ": ";
      const xLink = document.createElement("a");
      xLink.className = "legal-contact-link";
      xLink.href = "https://x.com/qii96_";
      xLink.target = "_blank";
      xLink.rel = "noopener noreferrer";
      xLink.textContent = "@qii96_";
      xItem.append(xLabel, xLink);

      list.append(emailItem, xItem);
      sectionContainer.append(list);
      return;
    }

    content.sections.forEach(function (section) {
      const sectionElement = document.createElement("section");
      sectionElement.className = "legal-section";

      const sectionHeading = document.createElement("h2");
      sectionHeading.textContent = window.FC_I18N.t(section[0]);
      const paragraph = document.createElement("p");
      paragraph.textContent = window.FC_I18N.t(section[1]);
      sectionElement.append(sectionHeading, paragraph);

      if (section[0] === "privacyHeadingTwo") {
        const adSettingsLink = document.createElement("a");
        adSettingsLink.className = "legal-contact-link";
        adSettingsLink.href = "https://myadcenter.google.com/";
        adSettingsLink.target = "_blank";
        adSettingsLink.rel = "noopener noreferrer";
        adSettingsLink.textContent = window.FC_I18N.t("googleAdSettings");
        sectionElement.append(adSettingsLink);
      }

      sectionContainer.append(sectionElement);
    });
  }

  renderLegalContent();
  document.addEventListener("fc:languagechange", renderLegalContent);
})();
