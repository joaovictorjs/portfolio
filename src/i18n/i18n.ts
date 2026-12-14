import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import pt from "./locales/pt.json";

i18n.use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            pt: { translation: pt },
            en: { translation: en },
        },
        supportedLngs: ["pt", "en"],
        fallbackLng: "en",
        detection: {
            order: ["localStorage", "navigator"],
            caches: ["localStorage"],
        },
        interpolation: {
            escapeValue: false,
        },
    });

const syncDocumentMeta = (lng: string) => {
    document.documentElement.lang = lng.startsWith("pt") ? "pt-BR" : "en";
    document.title = i18n.t("meta.title", { lng });
};

syncDocumentMeta(i18n.resolvedLanguage ?? i18n.language ?? "en");
i18n.on("languageChanged", syncDocumentMeta);

export default i18n;
