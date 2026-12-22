import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { api } from "../services/api";
import ResourceCard from "../components/ResourceCard";
import { useTranslation } from "../i18n/useTranslation";

const categories = ["Rights", "Scheme", "Helpline", "Organization"];

export default function Resources() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { t, translateMessage } = useTranslation();
  const search = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";

  useEffect(() => {
    api.getResources().then(setResources).catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const searchTerms = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return resources.filter((resource) => {
      const matchesCategory = !category || resource.category === category;
      const searchableText = `${resource.title} ${resource.description}`.toLowerCase();
      const matchesSearch = searchTerms.every((term) => searchableText.includes(term));
      return matchesCategory && matchesSearch;
    });
  }, [resources, category, search]);

  const chooseCategory = (value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set("category", value);
    else params.delete("category");
    setSearchParams(params);
  };

  const clear = () => {
    setSearchParams({});
  };

  const updateSearch = (value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set("q", value);
    else params.delete("q");
    setSearchParams(params, { replace: true });
  };

  return (
    <div className="page-container resource-directory" data-category={category || "All"}>
      <section className="page-hero">
        <span className="eyebrow">{t("directory.eyebrow")}</span>
        <h1>{t("directory.title")}</h1>
        <p>{t("directory.description")}</p>
      </section>

      <section className="directory">
        <aside className="filter-panel">
          <div className="filter-title"><SlidersHorizontal size={18} /><strong>{t("directory.filters")}</strong></div>
          <button className={!category ? "filter-option active" : "filter-option"} aria-pressed={!category} onClick={() => chooseCategory("")}>{t("directory.all")}</button>
          {categories.map((item) => (
            <button key={item} className={category === item ? "filter-option active" : "filter-option"} aria-pressed={category === item} onClick={() => chooseCategory(item)}>
              {t(`category.${item.toLowerCase()}`)}
            </button>
          ))}
          {(category || search) && <button className="clear-filter" onClick={clear}><X size={15} /> {t("directory.clear")}</button>}
        </aside>

        <div className="directory-main">
          <div className="directory-toolbar">
            <label className="search-box">
              <Search size={19} />
              <input
                type="search"
                aria-label={t("directory.searchLabel")}
                value={search}
                onChange={(event) => updateSearch(event.target.value)}
                placeholder={t("directory.searchPlaceholder")}
              />
              {search && <button className="search-clear" type="button" onClick={() => updateSearch("")} aria-label={t("directory.clearSearch")}><X size={16} /></button>}
            </label>
            <span aria-live="polite">{loading ? t("directory.loading") : t(filtered.length === 1 ? "directory.resource_one" : "directory.resource_many", { count: filtered.length })}</span>
          </div>
          {loading && <div className="loading-state"><span className="spinner"></span><p>{t("directory.loading")}</p></div>}
          {error && <div className="error-state">{t("directory.loadError")}: {translateMessage(error)}</div>}
          {!loading && !error && filtered.length === 0 && <div className="empty-state"><Search size={34} /><h2>{t("directory.noMatches")}</h2><p>{t("directory.tryAgain")}</p><button className="button primary" onClick={clear}>{t("directory.clear")}</button></div>}
          {!loading && !error && filtered.length > 0 && <div className="resource-grid">{filtered.map((resource) => <ResourceCard key={resource._id} resource={resource} />)}</div>}
        </div>
      </section>
    </div>
  );
}
