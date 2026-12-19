(function () {
  "use strict";

  const hexColorPattern = /^#[0-9A-Fa-f]{6}$/;

  function setTextField(fieldName, value) {
    if (typeof value !== "string" || value.trim() === "") return;

    document.querySelectorAll('[data-field="' + fieldName + '"]').forEach(function (element) {
      if (fieldName === "contactEmail" && element.tagName === "A") {
        element.setAttribute("href", "mailto:" + value);
        if (element.textContent.trim() !== "") {
          element.textContent = value;
        }
      } else if (fieldName === "heroTitle" || fieldName === "heroSubtitle") {
        element.textContent = value;
      } else {
        element.textContent = value;
      }
    });
  }

  async function loadContent() {
    try {
      const response = await fetch("./data/content.json", { cache: "no-store" });
      if (!response.ok) return;

      const content = await response.json();
      if (!content || typeof content !== "object") return;

      setTextField("heroTitle", content.heroTitle);
      setTextField("heroSubtitle", content.heroSubtitle);
      setTextField("contactEmail", content.contactEmail);

      if (typeof content.accentColor === "string" &&
          hexColorPattern.test(content.accentColor)) {
        document.documentElement.style.setProperty("--accent", content.accentColor);
      }
    } catch (error) {
      // HTML fallback stays in place if content.json cannot be loaded.
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadContent);
  } else {
    loadContent();
  }
})();
