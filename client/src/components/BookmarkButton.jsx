import { useState } from "react";
import { Bookmark } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/authStore";
import { useBookmarks } from "../context/useBookmarks";
import { useTranslation } from "../i18n/useTranslation";

export default function BookmarkButton({ resourceId }) {
  const { isAdmin, isUser } = useAuth();
  const bookmarks = useBookmarks();
  const { t, translateMessage } = useTranslation();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const errorMessage = error || bookmarks?.error;

  if (isAdmin) return null;

  if (!isUser) {
    return (
      <Link className="bookmark-button" to="/admin/login" aria-label={t("bookmark.signInLabel")}>
        <Bookmark size={17} />
        <span>{t("bookmark.signInToSave")}</span>
      </Link>
    );
  }

  const saved = bookmarks?.isBookmarked(resourceId) || false;
  const toggle = async () => {
    setError("");
    setSaving(true);
    try {
      await bookmarks.toggleBookmark(resourceId);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <span className="bookmark-control">
      <button
        className={`bookmark-button${saved ? " saved" : ""}`}
        type="button"
        aria-pressed={saved}
        disabled={saving || bookmarks?.loading}
        onClick={toggle}
      >
        <Bookmark size={17} fill={saved ? "currentColor" : "none"} />
        <span>{saving ? t("bookmark.saving") : saved ? t("bookmark.saved") : t("bookmark.save")}</span>
      </button>
      {errorMessage && <span className="bookmark-error" role="alert">{translateMessage(errorMessage)}</span>}
    </span>
  );
}
