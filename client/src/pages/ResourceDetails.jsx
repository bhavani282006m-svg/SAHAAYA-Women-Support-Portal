import { useEffect, useState } from "react";
import { ArrowLeft, ExternalLink, Phone } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { api } from "../services/api";
import BookmarkButton from "../components/BookmarkButton";
import { useTranslation } from "../i18n/useTranslation";

export default function ResourceDetails() {
  const { id } = useParams();
  const { locale, t, translateMessage } = useTranslation();
  const [resource, setResource] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getResource(id).then(setResource).catch((err) => setError(err.message));
  }, [id]);

  if (error) return <div className="page-container"><div className="error-state">{translateMessage(error)}</div></div>;
  if (!resource) return <div className="loading-state"><span className="spinner"></span><p>{t("resource.loading")}</p></div>;

  return (
    <div className="page-container detail-container">
      <Link className="back-link" to="/resources"><ArrowLeft size={17} /> {t("resource.back")}</Link>
      <article className={`detail-card category-${resource.category.toLowerCase()}`}>
        <span className={`category-pill ${resource.category.toLowerCase()}`}>{t(`category.${resource.category.toLowerCase()}`)}</span>
        <h1>{resource.title}</h1>
        <div className="detail-action-row"><BookmarkButton resourceId={resource._id} /></div>
        <p className="detail-description">{resource.description}</p>
        <div className="detail-meta">
          {resource.contactNumber && <div><Phone size={19} /><span><small>{t("resource.contactNumber")}</small><strong>{resource.contactNumber}</strong></span></div>}
          {resource.websiteLink && <div><ExternalLink size={19} /><span><small>{t("resource.officialWebsite")}</small><a href={resource.websiteLink} target="_blank" rel="noreferrer">{t("resource.visitWebsite")}</a></span></div>}
          <div><span><small>{t("resource.dateAdded")}</small><strong>{new Date(resource.dateAdded).toLocaleDateString(locale)}</strong></span></div>
          <div><span><small>{t("resource.lastVerified")}</small><strong>{new Date(resource.lastVerifiedAt).toLocaleDateString(locale)}</strong></span></div>
        </div>
        <div className="source-box"><strong>{t("resource.sourceReference")}</strong><a href={resource.sourceUrl} target="_blank" rel="noreferrer">{resource.sourceUrl}</a></div>
        <p className="disclaimer">{t("resource.disclaimer")}</p>
      </article>
    </div>
  );
}
