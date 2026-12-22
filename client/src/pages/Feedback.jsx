import { useEffect, useState } from "react";
import { MessageSquareText, Send } from "lucide-react";
import { api } from "../services/api";
import { StarRatingInput } from "../components/StarRating";
import { useTranslation } from "../i18n/useTranslation";

export default function Feedback() {
  const { t, translateMessage } = useTranslation();
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [average, setAverage] = useState(null);
  const [averageError, setAverageError] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    api.getFeedbackAverage()
      .then((data) => {
        if (active) setAverage(data);
      })
      .catch((requestError) => {
        if (active) setAverageError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess(false);
    if (rating < 1 || rating > 5) {
      setError("feedback.ratingInvalid");
      return;
    }
    if (message.trim().length < 10 || message.trim().length > 2000) {
      setError("feedback.messageInvalid");
      return;
    }

    setSubmitting(true);
    try {
      await api.submitFeedback({ rating, message: message.trim() });
      setMessage("");
      setRating(0);
      setSuccess(true);
      setAverageError("");
      api.getFeedbackAverage()
        .then(setAverage)
        .catch((requestError) => setAverageError(requestError.message));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container feedback-page">
      <section className="page-hero">
        <span className="eyebrow">{t("feedback.eyebrow")}</span>
        <h1>{t("feedback.title")}</h1>
        <p>{t("feedback.description")}</p>
      </section>

      <div className="feedback-layout">
        <section className="feedback-form-card">
          <div className="feedback-card-heading">
            <span className="category-icon"><MessageSquareText size={23} /></span>
            <div><span className="eyebrow">{t("feedback.formEyebrow")}</span><h2>{t("feedback.ratePrompt")}</h2></div>
          </div>
          {error && <div className="form-error" role="alert">{error.startsWith("feedback.") ? t(error) : translateMessage(error)}</div>}
          {success && <div className="form-success" role="status">{t("feedback.success")}</div>}
          <form onSubmit={submit}>
            <fieldset className="rating-fieldset">
              <legend>{t("feedback.rating")}</legend>
              <StarRatingInput value={rating} onChange={setRating} disabled={submitting} />
              <small>{rating ? t("feedback.ratingValue", { rating }) : t("feedback.chooseRating")}</small>
            </fieldset>
            <label className="feedback-message-label">
              {t("feedback.message")}
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={t("feedback.messagePlaceholder")}
                minLength={10}
                maxLength={2000}
                rows={6}
                required
              />
              <small>{t("feedback.messageHelp", { count: message.length })}</small>
            </label>
            <button className="button primary" disabled={submitting}>
              <Send size={17} /> {submitting ? t("feedback.submitting") : t("feedback.submit")}
            </button>
          </form>
        </section>

        <aside className="feedback-average-card">
          <span className="eyebrow">{t("feedback.communityRating")}</span>
          {loading && <p>{t("feedback.loadingRating")}</p>}
          {averageError && <p className="feedback-inline-error">{t("feedback.loadError")}: {translateMessage(averageError)}</p>}
          {!loading && !averageError && average && (
            <>
              <strong className="average-rating-value">{average.totalFeedback ? average.averageRating.toFixed(1) : "—"}</strong>
              <p>{average.totalFeedback
                ? t("feedback.ratingsCount", { count: average.totalFeedback })
                : t("feedback.noRatings")}</p>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
