import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { useAuth } from "../context/authStore";
import { useTranslation } from "../i18n/useTranslation";

export default function AdminLogin() {
  const { isAuthenticated, isAdmin, isUser, login } = useAuth();
  const { t, translateMessage } = useTranslation();
  const navigate = useNavigate();
  const [mode, setMode] = useState("admin");
  const [view, setView] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated && isAdmin) return <Navigate to="/admin" replace />;
  if (isAuthenticated && isUser) return <Navigate to="/dashboard" replace />;

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError("auth.invalidEmail");
    if (form.password.length < 8) return setError("auth.shortPassword");
    setLoading(true);
    try {
      if (mode === "admin") {
        const data = await api.login(form.email, form.password);
        login(data.token, data.admin);
        navigate("/admin");
      } else if (view === "register") {
        if (form.name.trim().length < 2) return setError("auth.nameTooShort");
        const data = await api.registerUser(form.name, form.email, form.password);
        login(data.token, data.user);
        navigate("/dashboard");
      } else {
        const data = await api.loginUser(form.email, form.password);
        login(data.token, data.user);
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-illustration" aria-hidden="true">
        <div className="login-orbit orbit-one"></div>
        <div className="login-orbit orbit-two"></div>
        <div className="login-figure"><LockKeyhole size={38} /></div>
        <div className="login-spark spark-one"></div>
        <div className="login-spark spark-two"></div>
      </div>
      <section className="login-card">
        <span className="login-icon"><LockKeyhole size={24} /></span>
        <div className="role-switch" role="tablist" aria-label={t("auth.role")}>
          <button type="button" className={mode === "user" ? "active" : ""} onClick={() => { setMode("user"); setError(""); }}>{t("auth.user")}</button>
          <button type="button" className={mode === "admin" ? "active" : ""} onClick={() => { setMode("admin"); setError(""); }}>{t("auth.admin")}</button>
        </div>
        {mode === "user" && (
          <div className="auth-view-switch">
            <button type="button" className={view === "login" ? "active" : ""} onClick={() => setView("login")}>{t("auth.signIn")}</button>
            <button type="button" className={view === "register" ? "active" : ""} onClick={() => setView("register")}>{t("auth.createAccount")}</button>
          </div>
        )}
        <h1>{mode === "admin" ? t("auth.adminTitle") : view === "register" ? t("auth.registerTitle") : t("auth.userTitle")}</h1>
        <p>{mode === "admin" ? t("auth.adminDescription") : t("auth.userDescription")}</p>
        {error && <div className="form-error">{error.startsWith("auth.") ? t(error) : translateMessage(error)}</div>}
        <form onSubmit={submit}>
          {mode === "user" && view === "register" && (
            <label>{t("auth.fullName")}<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t("auth.yourName")} required /></label>
          )}
          <label>{t("auth.email")}<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder={t("auth.emailPlaceholder")} required /></label>
          <label>{t("auth.password")}
            <div className="password-field"><input type={showPassword ? "text" : "password"} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder={t("auth.passwordPlaceholder")} required /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={t("auth.togglePassword")}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
          </label>
          <button className="button primary login-button" disabled={loading}>
            {loading ? t("auth.wait") : mode === "admin" ? t("auth.signInAdmin") : view === "register" ? t("auth.createAccount") : t("auth.signIn")}
          </button>
        </form>
      </section>
    </div>
  );
}
