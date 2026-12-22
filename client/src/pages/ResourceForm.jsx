import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../services/api";
import { useTranslation } from "../i18n/useTranslation";

const emptyForm = {
  title: "",
  category: "",
  description: "",
  contactNumber: "",
  websiteLink: "",
  sourceUrl: "",
  lastVerifiedAt: new Date().toISOString().slice(0, 10)
};

export default function ResourceForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, translateMessage } = useTranslation();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) api.getResource(id).then((resource) => setForm({
      ...resource,
      lastVerifiedAt: resource.lastVerifiedAt?.slice(0, 10) || ""
    })).catch((err) => setErrors([err.message]));
  }, [id]);

  const submit = async (event) => {
    event.preventDefault();
    const validationErrors = [];
    if (!form.title.trim()) validationErrors.push("form.titleRequired");
    if (!form.category) validationErrors.push("form.categoryRequired");
    if (form.description.trim().length < 20) validationErrors.push("form.descriptionShort");
    if (!/^https?:\/\//i.test(form.sourceUrl)) validationErrors.push("form.sourceRequired");
    if (form.websiteLink && !/^https?:\/\//i.test(form.websiteLink)) validationErrors.push("form.websiteInvalid");
    if (!form.lastVerifiedAt) validationErrors.push("form.dateRequired");
    setErrors(validationErrors);
    if (validationErrors.length) return;

    setLoading(true);
    setMessage("");
    try {
      if (id) await api.updateResource(id, form);
      else await api.createResource(form);
      setMessage(id ? "form.updated" : "form.added");
      setTimeout(() => navigate("/admin"), 700);
    } catch (err) {
      setErrors(err.errors || [err.message]);
    } finally {
      setLoading(false);
    }
  };

  const update = (field, value) => setForm({ ...form, [field]: value });

  return (
    <div className="page-container form-page">
      <Link className="back-link" to="/admin"><ArrowLeft size={17} /> {t("form.backDashboard")}</Link>
      <section className="resource-form-card">
        <div className="form-heading"><span className="eyebrow">{id ? t("form.updateResource") : t("form.newResource")}</span><h1>{id ? t("form.editResource") : t("form.addResource")}</h1></div>
        {errors.length > 0 && <div className="form-error"><strong>{t("form.correctErrors")}</strong><ul>{errors.map((error) => <li key={error}>{error.startsWith("form.") ? t(error) : translateMessage(error)}</li>)}</ul></div>}
        {message && <div className="form-success">{t(message)}</div>}
        <form onSubmit={submit}>
          <div className="form-grid">
            <label>{t("admin.title")} *<input value={form.title} onChange={(e) => update("title", e.target.value)} maxLength="160" /></label>
            <label>{t("admin.category")} *<select value={form.category} onChange={(e) => update("category", e.target.value)}><option value="">{t("form.selectCategory")}</option><option value="Rights">{t("category.rights")}</option><option value="Scheme">{t("category.scheme")}</option><option value="Helpline">{t("category.helpline")}</option><option value="Organization">{t("category.organization")}</option></select></label>
          </div>
          <label>{t("form.description")} *<textarea value={form.description} onChange={(e) => update("description", e.target.value)} rows="6" /><small>{t("form.minimumDescription", { count: form.description.length })}</small></label>
          <div className="form-grid">
            <label>{t("form.contactNumber")}<input value={form.contactNumber} onChange={(e) => update("contactNumber", e.target.value)} placeholder={t("form.contactPlaceholder")} /></label>
            <label>{t("form.websiteLink")}<input type="url" value={form.websiteLink} onChange={(e) => update("websiteLink", e.target.value)} placeholder="https://" /></label>
          </div>
          <div className="form-grid">
            <label>{t("form.sourceUrl")} *<input type="url" value={form.sourceUrl} onChange={(e) => update("sourceUrl", e.target.value)} placeholder="https://" /></label>
            <label>{t("form.lastVerified")} *<input type="date" value={form.lastVerifiedAt} onChange={(e) => update("lastVerifiedAt", e.target.value)} /></label>
          </div>
          <div className="form-actions"><Link className="button secondary" to="/admin">{t("form.cancel")}</Link><button className="button primary" disabled={loading}>{loading ? t("form.saving") : id ? t("form.updateResource") : t("form.saveResource")}</button></div>
        </form>
      </section>
    </div>
  );
}
