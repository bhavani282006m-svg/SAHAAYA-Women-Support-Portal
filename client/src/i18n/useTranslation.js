import { useContext } from "react";
import { LanguageContext } from "./languageStore";

export const useTranslation = () => useContext(LanguageContext);
