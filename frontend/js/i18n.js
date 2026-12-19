
// =====================================
// ARTHAMITRA - LANGUAGE SYSTEM
// =====================================

let strings = {};
let currentLang = localStorage.getItem("lang") || "en";

function lookup(path) {
    return path.split(".").reduce(
        (obj, key) => obj?.[key],
        strings
    );
}

window.t = function (path, fallback = "") {
    const value = lookup(path);

    return value !== undefined && value !== null
        ? value
        : (fallback || path);
};

window.setLang = async function (lang) {
    if (!["en", "kn"].includes(lang)) {
        lang = "en";
    }

    try {
        const response = await fetch("/i18n/" + lang + ".json");

        if (!response.ok) {
            throw new Error("Language file not found.");
        }

        strings = await response.json();
        currentLang = lang;

        document.documentElement.lang = lang;

        document.querySelectorAll("[data-i18n]").forEach(element => {
            element.textContent = window.t(element.dataset.i18n);
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            element.placeholder = window.t(
                element.dataset.i18nPlaceholder
            );
        });

        document.querySelectorAll("[data-i18n-title]").forEach(element => {
            element.title = window.t(element.dataset.i18nTitle);
        });

        document.querySelectorAll("[data-language-selector]").forEach(element => {
            element.value = lang;
        });

        const selectors = [
            "dashboardLanguage",
            "financeLanguage",
            "regLanguage"
        ];

        selectors.forEach(id => {
            const element = document.getElementById(id);
            if (element) element.value = lang;
        });

        localStorage.setItem("lang", lang);

        document.dispatchEvent(
            new CustomEvent("languageChanged", {
                detail: { lang: lang }
            })
        );

        console.log("Language loaded:", lang);

        return true;

    } catch (error) {
        console.error("Language loading error:", error);
        return false;
    }
};

window.getCurrentLanguage = function () {
    return currentLang;
};

async function initializeLanguage() {
    const savedLang = localStorage.getItem("lang") || "en";
    await window.setLang(savedLang);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeLanguage);
} else {
    initializeLanguage();
}
