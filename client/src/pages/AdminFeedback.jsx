import { useEffect, useState } from "react";
import { MessageSquareText, Save } from "lucide-react";
import { api } from "../services/api";
import { StarRatingDisplay } from "../components/StarRating";
import { useTranslation } from "../i18n/useTranslation";

function FeedbackReviewCard({ feedback, locale, onUpdated }) {
  const { t, translateMessage } = useTranslation();
  const [status, setStatus] = useState(feedback.status);
  const [adminReply, setAdminReply] = useState(feedback.adminReply || "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const saveReview = async (event) => {
    event.preventDefault();
    setError("");
    setSaved(false);
    setSaving(true);
    try {
      const updated = await api.updateFeedbackReview(feedback._id, { status, adminReply });
      onUpdated(updated);
      setSaved(true);
    } catch (requestError) {
      setError(translateMessage(requestError.message));
    } finally {
      setSaving(false);
    }
  };

  return (
    <article className="feedback-review-card">
      <div className="feedback-review-header">
        <div>
          <strong>{feedback.user?.name || t("feedback.unknownUser")}</strong>
          <span>{feedback.user?.email}</span>
        </div>
        <time dateTime={feedback.createdAt}>{new Date(feedback.createdAt).toLocaleDateString(locale)}</time>
      </div>
      <div className="feedback-review-rating"><StarRatingDisplay value={feedback.rating} /><strong>{feedback.rating}/5</strong></div>
      <p className="feedback-review-message">{feedback.message}</p>
      <form className="feedback-review-form" onSubmit={saveReview}>
        {error && <div className="form-error" role="alert">{error}</div>}
        {saved && <div className="form-success" role="status">{t("feedback.reviewSaved")}</div>}
        <label>{t("feedback.reviewStatus")}
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="new">{t("feedback.statusNew")}</option>
            <option value="reviewed">{t("feedback.statusReviewed")}</option>
          </select>
        </label>
        <label>{t("feedback.adminReply")}
          <textarea value={adminReply} onChange={(event) => setAdminReply(event.target.value)} maxLength={2000} rows={3} />
        </label>
        <button className="button primary" disabled={saving}><Save size={16} /> {saving ? t("feedback.savingReview") : t("feedback.saveReview")}</button>
      </form>
    </article>
  );
}

export default function AdminFeedback() {
  const { locale, t, translateMessage } = useTranslation();
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [average, setAverage] = useState(null);
  const [averageError, setAverageError] = useState("");

  useEffect(() => {
    let active = true;
    api.getAllFeedback()
      .then((items) => {
        if (active) setFeedback(items);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    api.getFeedbackAverage()
      .then((summary) => {
        if (active) setAverage(summary);
      })
      .catch((requestError) => {
        if (active) setAverageError(requestError.message);
      });
    return () => {
      active = false;
    };
  }, []);

  const updateItem = (updated) => {
    setFeedback((items) => items.map((item) => item._id === updated._id ? updated : item));
  };

  return (
    <div className="page-container admin-feedback-page">
      <section className="page-hero">
        <span className="eyebrow">{t("feedback.adminEyebrow")}</span>
        <h1>{t("feedback.manage")}</h1>
        <p>{t("feedback.adminDescription")}</p>
      </section>
      {average && (
        <section className="feedback-admin-summary">
          <span className="eyebrow">{t("feedback.communityRating")}</span>
          <strong>{average.totalFeedback ? average.averageRating.toFixed(1) : "—"}</strong>
          <span>{t("feedback.ratingsCount", { count: average.totalFeedback })}</span>
        </section>
      )}
      {averageError && <p className="feedback-inline-error">{t("feedback.loadError")}: {translateMessage(averageError)}</p>}
      {error && <div className="error-state">{t("feedback.loadError")}: {translateMessage(error)}</div>}
      {loading && <div className="loading-state"><span className="spinner"></span><p>{t("feedback.loading")}</p></div>}
      {!loading && !error && feedback.length === 0 && <div className="empty-state"><MessageSquareText size={32} /><h2>{t("feedback.emptyAdmin")}</h2></div>}
      {!loading && !error && feedback.length > 0 && (
        <div className="feedback-review-list">
          {feedback.map((item) => (
            <FeedbackReviewCard key={item._id} feedback={item} locale={locale} onUpdated={updateItem} />
          ))}
        </div>
      )}
    </div>
  );
}
