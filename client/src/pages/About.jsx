import { HeartHandshake, Scale, Users, ShieldCheck } from "lucide-react";
import { useTranslation } from "../i18n/useTranslation";

export default function About() {
  const { t } = useTranslation();
  return (
    <div className="page-container">
      <section className="about-hero"><span className="eyebrow">{t("about.eyebrow")}</span><h1>{t("about.title")}</h1><p>{t("about.description")}</p></section>
      <section className="about-grid">
        <article><Scale /><h2>{t("about.mission")}</h2><p>{t("about.missionCopy")}</p></article>
        <article><Users /><h2>{t("about.vision")}</h2><p>{t("about.visionCopy")}</p></article>
        <article><HeartHandshake /><h2>{t("about.values")}</h2><p>{t("about.valuesCopy")}</p></article>
        <article><ShieldCheck /><h2>{t("about.awareness")}</h2><p>{t("about.awarenessCopy")}</p></article>
      </section>
      <section className="disclaimer-wide"><strong>{t("about.responsible")}</strong><p>{t("about.disclaimer")}</p></section>
    </div>
  );
}
