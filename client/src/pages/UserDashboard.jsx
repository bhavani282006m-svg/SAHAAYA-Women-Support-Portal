import { useEffect, useState } from "react";
import { ArrowRight, Building2, CalendarDays, HeartHandshake, MessageSquareText, Phone, Save, Scale, ShieldCheck, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import { useAuth } from "../context/authStore";
import { useBookmarks } from "../context/useBookmarks";
import ResourceCard from "../components/ResourceCard";
import { useTranslation } from "../i18n/useTranslation";
import { StarRatingDisplay } from "../components/StarRating";

const categoryCards = [
  { category: "Rights", icon: Scale, copyKey: "category.rightsCopy" },
  { category: "Scheme", icon: ShieldCheck, copyKey: "category.schemeCopy" },
  { category: "Helpline", icon: Phone, copyKey: "category.helplineCopy" },
  { category: "Organization", icon: Building2, copyKey: "category.organizationCopy" }
];

export default function UserDashboard() {
  const { account, updateAccount } = useAuth();
  const { bookmarkIds, loading: bookmarksLoading, error: bookmarksError } = useBookmarks();
  const { locale, t, translateMessage } = useTranslation();
  const [resources, setResources] = useState([]);
  const [error, setError] = useState("");
  const [profile, setProfile] = useState(account);
  const [form, setForm] = useState({ name: account?.name || "", email: account?.email || "" });
  const [profileError, setProfileError] = useState("");
  const [profileMessage, setProfileMessage] = useState("");
  const [profileLoading, setProfileLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedbackItems, setFeedbackItems] = useState([]);
  const [feedbackLoading, setFeedbackLoading] = useState(true);
  const [feedbackError, setFeedbackError] = useState("");

  useEffect(() => {
    api.getResources().then(setResources).catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    let active = true;
    api.getMyProfile()
      .then((data) => {
        if (!active) return;
        setProfile(data);
        setForm({ name: data.name, email: data.email });
      })
      .catch((err) => {
        if (active) setProfileError(err.message);
      })
      .finally(() => {
        if (active) setProfileLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    api.getMyFeedback()
      .then((items) => {
        if (active) setFeedbackItems(items);
      })
      .catch((requestError) => {
        if (active) setFeedbackError(requestError.message);
      })
      .finally(() => {
        if (active) setFeedbackLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const saveProfile = async (event) => {
    event.preventDefault();
    setProfileError("");
    setProfileMessage("");
    setSaving(true);
    try {
      const updatedProfile = await api.updateMyProfile(form);
      setProfile(updatedProfile);
      setForm({ name: updatedProfile.name, email: updatedProfile.email });
      updateAccount(updatedProfile);
      setProfileMessage("dashboard.profileSaved");
    } catch (err) {
      setProfileError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (date) => date
    ? new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(new Date(date))
    : "Not available";
  const savedResources = resources.filter((resource) => bookmarkIds.has(String(resource._id)));

  return (
    <div className="user-dashboard">
      <section className="user-hero">
        <div className="user-hero-copy">
          <span className="eyebrow">{t("dashboard.userEyebrow")}</span>
          <h1>{t("dashboard.welcome", { name: profile?.name || account?.name || t("auth.user") })}</h1>
          <p>{t("dashboard.userIntro")}</p>
          <Link className="button primary" to="/resources">{t("dashboard.exploreResources")} <ArrowRight size={18} /></Link>
        </div>
        <div className="user-hero-art" aria-label={t("home.visualLabel")}>
          <div className="empowerment-sphere"></div>
          <div className="empowerment-person person-left"><span></span></div>
          <div className="empowerment-person person-center"><span></span></div>
          <div className="empowerment-person person-right"><span></span></div>
          <div className="empowerment-seal"><HeartHandshake size={25} /></div>
        </div>
        <aside className="user-profile-card">
          <div className="user-profile-avatar"><UserRound size={26} /></div>
          <strong>{profile?.name || account?.name || `SAHAAYA ${t("auth.user")}`}</strong>
          <span>{profile?.email || account?.email}</span>
          <small>{t("dashboard.communityMember")}</small>
        </aside>
      </section>

      <section className="personal-overview page-container">
        <div className="section-heading row-heading">
          <div><span>{t("dashboard.account")}</span><h2>{t("dashboard.overview")}</h2></div>
        </div>
        <div className="personal-overview-grid">
          <article className="personal-activity-card">
            <div className="personal-card-heading"><CalendarDays size={20} /><h3>{t("dashboard.activity")}</h3></div>
            <p>{t("dashboard.privateActivity")}</p>
            {profileLoading ? <p>{t("dashboard.loadingAccount")}</p> : profile && (
              <dl className="account-dates">
                <div><dt>{t("dashboard.memberSince")}</dt><dd>{formatDate(profile.createdAt)}</dd></div>
                <div><dt>{t("dashboard.profileUpdated")}</dt><dd>{formatDate(profile.updatedAt)}</dd></div>
              </dl>
            )}
          </article>
          <article className="personal-settings-card">
            <div className="personal-card-heading"><UserRound size={20} /><h3>{t("dashboard.settings")}</h3></div>
            <p>{t("dashboard.settingsDescription")}</p>
            {profileError && <div className="form-error" role="alert">{translateMessage(profileError)}</div>}
            {profileMessage && <div className="form-success" role="status">{t(profileMessage)}</div>}
            {profileLoading ? <p>{t("dashboard.loadingProfile")}</p> : profile && (
              <form className="profile-settings-form" onSubmit={saveProfile}>
                <label>{t("auth.fullName")}
                  <input
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    minLength="2"
                    maxLength="100"
                    autoComplete="name"
                    required
                  />
                </label>
                <label>{t("auth.email")}
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                    autoComplete="email"
                    required
                  />
                </label>
                <button className="button primary" disabled={saving}>
                  <Save size={17} /> {saving ? t("dashboard.saving") : t("dashboard.saveChanges")}
                </button>
              </form>
            )}
          </article>
        </div>
      </section>

      <section className="section saved-section">
        <div className="section-heading row-heading">
          <div><span>{t("dashboard.library")}</span><h2>{t("dashboard.savedResources")}</h2></div>
          <Link className="text-link" to="/resources">{t("dashboard.browseResources")} <ArrowRight size={17} /></Link>
        </div>
        {bookmarksLoading && <p className="saved-hint">{t("dashboard.loadingSaved")}</p>}
        {bookmarksError && <div className="error-state">{t("dashboard.loadingSavedError")}: {translateMessage(bookmarksError)}</div>}
        {!bookmarksLoading && !bookmarksError && savedResources.length === 0 && (
          <div className="empty-state saved-empty">
            <p>{t("dashboard.noSaved")}</p>
            <Link className="button primary" to="/resources">{t("dashboard.exploreResources")} <ArrowRight size={17} /></Link>
          </div>
        )}
        {savedResources.length > 0 && (
          <div className="resource-grid">
            {savedResources.map((resource) => <ResourceCard key={resource._id} resource={resource} />)}
          </div>
        )}
      </section>

      <section className="section feedback-history-section">
        <div className="section-heading row-heading">
          <div><span>{t("feedback.historyEyebrow")}</span><h2>{t("feedback.history")}</h2></div>
          <Link className="button primary" to="/feedback"><MessageSquareText size={17} /> {t("feedback.leaveFeedback")}</Link>
        </div>
        {feedbackLoading && <p className="saved-hint">{t("feedback.loading")}</p>}
        {feedbackError && <div className="error-state">{t("feedback.loadError")}: {translateMessage(feedbackError)}</div>}
        {!feedbackLoading && !feedbackError && feedbackItems.length === 0 && (
          <div className="empty-state saved-empty"><p>{t("feedback.empty")}</p></div>
        )}
        {!feedbackError && feedbackItems.length > 0 && (
          <div className="feedback-history-list">
            {feedbackItems.map((item) => (
              <article className="feedback-history-card" key={item._id}>
                <div className="feedback-history-heading">
                  <StarRatingDisplay value={item.rating} />
                  <time dateTime={item.createdAt}>{formatDate(item.createdAt)}</time>
                </div>
                <p>{item.message}</p>
                <span className={`feedback-status ${item.status}`}>{t(item.status === "reviewed" ? "feedback.statusReviewed" : "feedback.statusNew")}</span>
                {item.adminReply && <div className="feedback-admin-reply"><strong>{t("feedback.adminReply")}</strong><p>{item.adminReply}</p></div>}
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="user-categories">
        <div className="section-heading centered"><span>{t("dashboard.exploreSupport")}</span><h2>{t("dashboard.whatKnow")}</h2></div>
        <div className="category-grid">
          {categoryCards.map(({ category, icon: Icon, copyKey }) => (
            <Link className="category-card user-category-card" to={`/resources?category=${category}`} key={category}>
              <span className="category-icon"><Icon size={25} /></span>
              <h3>{t(`category.${category.toLowerCase()}`)}</h3>
              <p>{t(copyKey)}</p>
              <ArrowRight className="category-arrow" size={18} />
            </Link>
          ))}
        </div>
      </section>

      <section className="section featured-section">
        <div className="section-heading row-heading">
          <div><span>{t("dashboard.curated")}</span><h2>{t("dashboard.latestResources")}</h2></div>
          <Link className="text-link" to="/resources">{t("dashboard.viewDirectory")} <ArrowRight size={17} /></Link>
        </div>
        {error && <div className="error-state">{translateMessage(error)}</div>}
        {!error && <div className="resource-grid">{resources.slice(0, 6).map((resource) => <ResourceCard key={resource._id} resource={resource} />)}</div>}
      </section>
    </div>
  );
}
