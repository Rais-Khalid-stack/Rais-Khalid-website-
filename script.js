(() => {
  "use strict";
  const languageButton = document.getElementById("langBtn");
  const menuButton = document.getElementById("menuBtn");
  const navigation = document.getElementById("mainNav");
  const year = document.getElementById("year");

  function setLanguage(language) {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ps" ? "rtl" : "ltr";
    document.body.classList.toggle("ps", language === "ps");
    document.querySelectorAll("[data-en][data-ps]").forEach((element) => {
      element.innerHTML = element.dataset[language];
    });
    languageButton.textContent = language === "en" ? "پښتو" : "English";
    languageButton.setAttribute("aria-label", language === "en" ? "Switch to Pashto" : "Switch to English");
    try { localStorage.setItem("rk-language", language); } catch (_) {}
  }

  languageButton.addEventListener("click", () => {
    const nextLanguage = document.documentElement.lang === "en" ? "ps" : "en";
    setLanguage(nextLanguage);
  });

  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
      menuButton.textContent = "☰";
    });
  });

  year.textContent = new Date().getFullYear();

  let savedLanguage = "en";
  try {
    const stored = localStorage.getItem("rk-language");
    if (stored === "ps" || stored === "en") savedLanguage = stored;
  } catch (_) {}
  setLanguage(savedLanguage);
})();
