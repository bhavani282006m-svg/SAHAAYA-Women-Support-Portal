import { useEffect, useState } from "react";
import { Edit3, Plus, Trash2, Scale, ShieldCheck, Phone, Building2, LayoutGrid, Users, Settings, LogOut, MessageSquareText, PieChart } from "lucide-react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import { useAuth } from "../context/authStore";
import { useTranslation } from "../i18n/useTranslation";

export default function Dashboard() {
  const [resources, setResources] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [userCount, setUserCount] = useState(0);
  const { account, logout } = useAuth();
  const { locale, t, translateMessage } = useTranslation();

  const load = () => api.getResources().then(setResources).catch((err) => setError(err.message));
  useEffect(() => {
    load();
    api.getUserCount().then((data) => setUserCount(data.count)).catch(() => setUserCount(0));
  }, []);

  const remove = async (resource) => {
    if (!window.confirm(t("admin.deleteConfirm", { title: resource.title }))) return;
    try {
      await api.deleteResource(resource._id);
      setMessage("admin.deleted");
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const count = (category) => resources.filter((resource) => resource.category === category).length;
  const cards = [
    [t("admin.totalResources"), resources.length, LayoutGrid],
    [t("admin.rights"), count("Rights"), Scale],
    [t("admin.schemes"), count("Scheme"), ShieldCheck],
    [t("admin.helplines"), count("Helpline"), Phone],
    [t("admin.organizations"), count("Organization"), Building2],
    [t("admin.registeredUsers"), userCount, Users]
  ];

  return (
    <div className="dashboard-shell">
      <aside className="admin-sidebar">
        <div className="sidebar-brand"><span><LayoutGrid size={20} /></span><strong>SAHAAYA</strong></div>
        <nav>
          <span className="sidebar-label">{t("admin.workspace")}</span>
          <Link className="sidebar-link active" to="/admin"><LayoutGrid size={18} />{t("admin.overview")}</Link>
          <Link className="sidebar-link" to="/admin/resources/new"><Plus size={18} />{t("admin.addResource")}</Link>
          <Link className="sidebar-link" to="/admin/feedback"><MessageSquareText size={18} />{t("feedback.manage")}</Link>
          <span className="sidebar-label">{t("admin.management")}</span>
          <Link className="sidebar-link" to="/resources"><Building2 size={18} />{t("admin.publicDirectory")}</Link>
          <span className="sidebar-link"><Settings size={18} />{t("admin.systemSettings")}</span>
        </nav>
        <div className="admin-profile">
          <div className="profile-avatar">{account?.name?.charAt(0)?.toUpper || "A"}</div>
          <div><strong>{account?.name || t("auth.admin")}</strong><span>{t("auth.admin")}</span></div>
          <button onClick={logout} aria-label={t("nav.logout")}><LogOut size={16} /></button>
        </div>
      </aside>
      <main className="dashboard page-container">
      <div className="dashboard-header"><div><span className="eyebrow">{t("admin.administration")}</span><h1>{t("admin.dashboardTitle")}</h1></div><Link className="button primary" to="/admin/resources/new"><Plus size={18} /> {t("admin.addResource")}</Link></div>
      {message && <div className="form-success">{t(message)}</div>}
      {error && <div className="form-error">{translateMessage(error)}</div>}
      <div className="stat-grid">{cards.map(([label, value, Icon]) => <article className="stat-card" key={label}><span><Icon size={20} /></span><div><strong>{value}</strong><p>{label}</p></div></article>)}</div>
      <section className="dashboard-analytics">
        <div className="analytics-card">
          <div className="analytics-heading"><div><span>{t("admin.resourceDistribution")}</span><h2>{t("admin.categoryOverview")}</h2></div><PieChart size={22} /></div>
          <div className="category-bars">
            {[
              [t("admin.rights"), count("Rights"), "rights"],
              [t("admin.schemes"), count("Scheme"), "scheme"],
              [t("admin.helplines"), count("Helpline"), "helpline"],
              [t("admin.organizations"), count("Organization"), "organization"]
            ].map(([label, value, className]) => (
              <div className="category-bar" key={label}>
                <div><span>{label}</span><strong>{value}</strong></div>
                <div className="bar-track"><span className={className} style={{ width: `${resources.length ? Math.max(8, (value / resources.length) * 100) : 0}%` }}></span></div>
              </div>
            ))}
          </div>
        </div>
        <div className="coverage-card">
          <span>{t("admin.directoryCoverage")}</span>
          <div className="coverage-orbit"><div><strong>{resources.length}</strong><small>{t("admin.resources")}</small></div></div>
          <p>{resources.length ? t("admin.liveRecords") : t("admin.noResources")}</p>
        </div>
      </section>
      <section className="table-section">
        <h2>{t("admin.manageResources")}</h2>
        <div className="table-wrap">
          <table><thead><tr><th>{t("admin.title")}</th><th>{t("admin.category")}</th><th>{t("resource.lastVerified")}</th><th>{t("admin.actions")}</th></tr></thead>
            <tbody>{resources.map((resource) => (
              <tr key={resource._id}><td><strong>{resource.title}</strong></td><td><span className={`category-pill ${resource.category.toLowerCase()}`}>{t(`category.${resource.category.toLowerCase()}`)}</span></td><td>{new Date(resource.lastVerifiedAt).toLocaleDateString(locale)}</td><td><div className="table-actions"><Link className="action-button" to={`/admin/resources/${resource._id}/edit`}><Edit3 size={16} /> {t("admin.edit")}</Link><button className="action-button danger" onClick={() => remove(resource)}><Trash2 size={16} /> {t("admin.delete")}</button></div></td></tr>
            ))}</tbody>
          </table>
        </div>
      </section>
      </main>
    </div>
  );
}
