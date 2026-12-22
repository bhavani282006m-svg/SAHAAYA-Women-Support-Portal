import { Star } from "lucide-react";
import { useTranslation } from "../i18n/useTranslation";

export function StarRatingInput({ value, onChange, disabled = false }) {
  const { t } = useTranslation();

  return (
    <div className="star-rating-input" role="group" aria-label={t("feedback.ratePrompt")}>
      {[1, 2, 3, 4, 5].map((rating) => (
        <button
          key={rating}
          type="button"
          className={rating <= value ? "star-button selected" : "star-button"}
          aria-label={t("feedback.starLabel", { count: rating })}
          aria-pressed={value === rating}
          disabled={disabled}
          onClick={() => onChange(rating)}
        >
          <Star size={30} fill={rating <= value ? "currentColor" : "none"} />
        </button>
      ))}
    </div>
  );
}

export function StarRatingDisplay({ value }) {
  const { t } = useTranslation();

  return (
    <span className="star-rating-display" role="img" aria-label={t("feedback.ratingValue", { rating: value })}>
      {[1, 2, 3, 4, 5].map((rating) => (
        <Star key={rating} size={16} fill={rating <= value ? "currentColor" : "none"} />
      ))}
    </span>
  );
}
