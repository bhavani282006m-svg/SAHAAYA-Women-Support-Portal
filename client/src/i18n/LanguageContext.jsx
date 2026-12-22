import { useCallback, useEffect, useMemo, useState } from "react";
import { localeByLanguage, supportedLanguages, translations } from "./translations";
import { LanguageContext } from "./languageStore";

const serverErrorKeys = {
  "Invalid email or password": "auth.invalidCredentials",
  "An account with that email already exists": "auth.emailExists",
  "Enter a valid email": "auth.emailValidation",
  "Password must be at least 8 characters": "auth.passwordValidation",
  "Name must be at least 2 characters": "auth.nameValidation",
  "Name must be between 2 and 100 characters": "auth.nameRange",
  "Resource not found": "errors.resourceNotFound",
  "User account not found": "errors.accountNotFound",
  "Bookmark not found": "errors.bookmarkNotFound",
  "Feedback not found": "errors.feedbackNotFound",
  "Rating must be between 1 and 5": "errors.feedbackRatingInvalid",
  "Feedback must be between 10 and 2000 characters": "errors.feedbackMessageInvalid",
  "Provide a feedback status or admin reply only": "errors.feedbackReviewFields",
  "Feedback status is invalid": "errors.feedbackStatusInvalid",
  "A valid resource ID is required": "errors.invalidResourceId",
  "Invalid value": "errors.invalidInput",
  "Something went wrong": "errors.generic",
  "Authentication required": "errors.authenticationRequired",
  "Invalid or expired session": "errors.sessionExpired",
  "Administrator access required": "errors.adminRequired",
  "User access required": "errors.userRequired",
  "Validation failed": "errors.validationFailed"
};

function getInitialLanguage() {
  try {
    const storedLanguage = localStorage.getItem("sahaaya_language");
    return supportedLanguages.includes(storedLanguage) ? storedLanguage : "en";
  } catch {
    return "en";
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = useCallback((nextLanguage) => {
    if (!supportedLanguages.includes(nextLanguage)) {
      throw new Error(`Unsupported language: ${nextLanguage}`);
    }
    localStorage.setItem("sahaaya_language", nextLanguage);
    setLanguageState(nextLanguage);
  }, []);

  const t = useCallback((key, values = {}) => {
    const text = translations[language][key] || translations.en[key] || key;
    return text.replace(/\{\{(\w+)\}\}/g, (_, name) => String(values[name] ?? ""));
  }, [language]);

  const translateMessage = useCallback((message) => {
    const key = serverErrorKeys[message];
    return key ? t(key) : message;
  }, [t]);

  const value = useMemo(() => ({
    language,
    locale: localeByLanguage[language],
    changeLanguage,
    t,
    translateMessage
  }), [language, changeLanguage, t, translateMessage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

