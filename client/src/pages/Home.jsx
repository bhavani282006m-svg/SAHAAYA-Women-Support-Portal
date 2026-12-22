import { ArrowRight, Building2, Scale, ShieldCheck, Phone, HeartHandshake, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../services/api";
import ResourceCard from "../components/ResourceCard";
import { useTranslation } from "../i18n/useTranslation";

const categories = [
  { category: "Rights", icon: Scale, copyKey: "category.rightsCopy" },
  { category: "Scheme", icon: ShieldCheck, copyKey: "category.schemeCopy" },
  { category: "Helpline", icon: Phone, copyKey: "category.helplineCopy" },
  { category: "Organization", icon: Building2, copyKey: "category.organizationCopy" }
];

export default function Home() {
  const { t } = useTranslation();
  const [resources, setResources] = useState([]);
  useEffect(() => {
    api.getResources().then(setResources).catch(() => setResources([]));
  }, []);

  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">{t("home.eyebrow")}</span>
          <h1>{t("home.title")}</h1>
          <p>{t("home.description")}</p>
          <div className="hero-actions">
            <Link className="button primary" to="/resources">{t("home.exploreResources")} <ArrowRight size={18} /></Link>
            <Link className="button secondary" to="/resources?category=Rights">{t("home.knowRights")}</Link>
          </div>
        </div>
        <div className="hero-visual" aria-label={t("home.visualLabel")}>
          <div className="arch-card">
            <div className="portrait portrait-one"></div>
            <div className="portrait portrait-two"></div>
            <div className="portrait portrait-three"></div>
          </div>
          <div className="visual-badge"><HeartHandshake size={24} /><span><strong>{t("home.supportStarts")}</strong><br />{t("home.withInformation")}</span></div>
        </div>
      </section>

      <section className="section categories-section">
        <div className="section-heading centered"><span>{t("home.whereHelp")}</span><h2>{t("home.knowledge")}</h2></div>
        <div className="category-grid">
          {categories.map(({ category, icon: Icon, copyKey }) => (
            <Link className="category-card" to={`/resources?category=${category}`} key={category}>
              <span className="category-icon"><Icon size={25} /></span>
              <h3>{t(`category.${category.toLowerCase()}`)}</h3><p>{t(copyKey)}</p><ArrowRight className="category-arrow" size={18} />
            </Link>
          ))}
        </div>
      </section>

      {resources.length > 0 && (
        <section className="section featured-section">
          <div className="section-heading row-heading"><div><span>{t("home.officialInformation")}</span><h2>{t("home.featuredResources")}</h2></div><Link className="text-link" to="/resources">{t("home.viewAllResources")} <ArrowRight size={17} /></Link></div>
          <div className="resource-grid">{resources.slice(0, 3).map((resource) => <ResourceCard key={resource._id} resource={resource} />)}</div>
        </section>
      )}

      <section className="section why-section">
        <div className="why-panel">
          <span className="eyebrow">{t("home.why")}</span>
          <h2>{t("home.whyTitle")}</h2>
          <p>{t("home.whyDescription")}</p>
        </div>
        <div className="why-list">
          <div><span>01</span><div><h3>{t("home.accessible")}</h3><p>{t("home.accessibleDescription")}</p></div></div>
          <div><span>02</span><div><h3>{t("home.sourceLed")}</h3><p>{t("home.sourceLedDescription")}</p></div></div>
          <div><span>03</span><div><h3>{t("home.simple")}</h3><p>{t("home.simpleDescription")}</p></div></div>
        </div>
      </section>

      <section className="section support-banner">
        <div><Search size={26} /><div><span>{t("home.needSupport")}</span><h2>{t("home.startTrusted")}</h2></div></div>
        <Link className="button white" to="/resources">{t("home.searchDirectory")} <ArrowRight size={18} /></Link>
      </section>
    </>
  );
}
