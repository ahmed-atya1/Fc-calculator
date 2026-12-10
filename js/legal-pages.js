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
      sections: [
        ["contactHeadingOne", "contactIntro"]
      ],
      contactLink: true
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

      if (content.contactLink) {
        const contactEmail = window.FC && window.FC.CONTACT_EMAIL
          ? window.FC.CONTACT_EMAIL
          : "YOUR_EMAIL@example.com";
        const emailLabel = document.createElement("p");
        emailLabel.textContent = window.FC_I18N.t("contactEmailLabel") + ": ";
        const emailLink = document.createElement("a");
        emailLink.className = "legal-contact-link";
        emailLink.href = "mailto:" + contactEmail;
        emailLink.textContent = contactEmail;
        emailLabel.append(emailLink);
        sectionElement.append(emailLabel);

        const form = document.createElement("form");
        form.className = "contact-form";
        form.id = "contact-form";

        [
          { key: "contactFormName", name: "name", type: "text" },
          { key: "contactFormEmail", name: "email", type: "email" }
        ].forEach(function (field) {
          const label = document.createElement("label");
          label.htmlFor = "contact-" + field.name;
          label.textContent = window.FC_I18N.t(field.key);
          const input = document.createElement("input");
          input.id = label.htmlFor;
          input.name = field.name;
          input.type = field.type;
          input.autocomplete = field.name;
          input.required = true;
          form.append(label, input);
        });

        const messageLabel = document.createElement("label");
        messageLabel.htmlFor = "contact-message";
        messageLabel.textContent = window.FC_I18N.t("contactFormMessage");
        const message = document.createElement("textarea");
        message.id = "contact-message";
        message.name = "message";
        message.rows = 6;
        message.required = true;
        form.append(messageLabel, message);

        const submit = document.createElement("button");
        submit.type = "submit";
        submit.className = "cookie-button cookie-accept";
        submit.textContent = window.FC_I18N.t("contactFormSubmit");
        const hint = document.createElement("p");
        hint.className = "contact-form-hint";
        hint.textContent = window.FC_I18N.t("contactFormHint");
        const status = document.createElement("p");
        status.className = "contact-form-status";
        status.setAttribute("aria-live", "polite");
        form.append(submit, hint, status);
        sectionElement.append(form);
      }

      sectionContainer.append(sectionElement);
    });
  }

  renderLegalContent();
  document.addEventListener("fc:languagechange", renderLegalContent);
})();
