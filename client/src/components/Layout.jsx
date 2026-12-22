import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Heart, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/authStore";
import { useTranslation } from "../i18n/useTranslation";

const copyrightTimestamp = Date.now();

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, isAdmin, isUser, logout } = useAuth();
  const { language, locale, changeLanguage, t } = useTranslation();
  const navigate = useNavigate();

  const leaveAdmin = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="app-shell">
      <header className="navbar">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <span className="brand-mark">
            <Heart size={19} fill="currentColor" />
          </span>
          <span>
            <strong>SAHAAYA</strong>
            <small>{t("brand.tagline")}</small>
          </span>
        </Link>
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label={t("nav.toggle")}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          <NavLink to="/" end onClick={() => setOpen(false)}>
            {t("nav.home")}
          </NavLink>
          <NavLink to="/resources" onClick={() => setOpen(false)}>
            {t("nav.resources")}
          </NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>
            {t("nav.about")}
          </NavLink>
          {isAuthenticated ? (
            <>
              {isAdmin && (
                <NavLink to="/admin" onClick={() => setOpen(false)}>
                  {t("nav.dashboard")}
                </NavLink>
              )}
              {isUser && (
                <NavLink to="/dashboard" onClick={() => setOpen(false)}>
                  {t("nav.myDashboard")}
                </NavLink>
              )}
              {isUser && (
                <NavLink to="/feedback" onClick={() => setOpen(false)}>
                  {t("nav.feedback")}
                </NavLink>
              )}
              <button className="nav-logout" onClick={leaveAdmin}>
                <LogOut size={16} /> {t("nav.logout")}
              </button>
            </>
          ) : (
            <NavLink
              className="admin-link"
              to="/admin/login"
              onClick={() => setOpen(false)}
            >
              {t("nav.adminLogin")}
            </NavLink>
          )}
          <label className="language-selector">
            <span className="visually-hidden">{t("language.choose")}</span>
            <select
              value={language}
              onChange={(event) => changeLanguage(event.target.value)}
              aria-label={t("language.choose")}
            >
              <option value="en">English</option>
              <option value="ta">தமிழ்</option>
              <option value="te">తెలుగు</option>
              <option value="hi">हिन्दी</option>
              <option value="te">తెలుగు</option>
            </select>
          </label>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <div className="footer-grid">
          <div>
            <Link className="brand footer-brand" to="/">
              <span className="brand-mark">
                <Heart size={18} fill="currentColor" />
              </span>
              <strong>SAHAAYA</strong>
            </Link>
            <p>{t("footer.description")}</p>
          </div>
          <div>
            <h3>{t("footer.explore")}</h3>
            <Link to="/resources">{t("footer.resourceDirectory")}</Link>
            <Link to="/resources?category=Rights">
              {t("footer.womensRights")}
            </Link>
            <Link to="/about">{t("footer.aboutSahaaya")}</Link>
          </div>
          <div>
            <h3>{t("footer.important")}</h3>
            <p>{t("footer.emergency")}</p>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Intl.DateTimeFormat(locale, { year: "numeric" }).format(copyrightTimestamp)}{" "}
          SAHAAYA. {t("footer.informationalUse")}
        </div>
      </footer>
    </div>
  );
}
