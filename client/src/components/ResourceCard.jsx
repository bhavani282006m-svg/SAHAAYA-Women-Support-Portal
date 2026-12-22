import { ArrowRight, ExternalLink, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import BookmarkButton from "./BookmarkButton";
import { useTranslation } from "../i18n/useTranslation";

export default function ResourceCard({ resource }) {
  const { t } = useTranslation();
  const categoryLabel = t(`category.${resource.category.toLowerCase()}`);

  return (
    <article className={`resource-card category-${resource.category.toLowerCase()}`}>
      <div className="resource-card-top">
        <span className={`category-pill ${resource.category.toLowerCase()}`}>{categoryLabel}</span>
        <BookmarkButton resourceId={resource._id} />
      </div>
      <h3>{resource.title}</h3>
      <p>{resource.description}</p>
      {resource.contactNumber && <div className="resource-contact"><Phone size={16} /> {resource.contactNumber}</div>}
      <div className="card-actions">
        <Link className="text-link" to={`/resources/${resource._id}`}>{t("resource.viewDetails")} <ArrowRight size={16} /></Link>
        {resource.websiteLink && <a className="icon-link" href={resource.websiteLink} target="_blank" rel="noreferrer" aria-label={t("resource.officialWebsite")}><ExternalLink size={17} /></a>}
      </div>
    </article>
  );
}
