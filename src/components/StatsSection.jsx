import { useTranslation } from "react-i18next";
import "../styles/StatsSection.css";

export const StatsSection = () => {
  const { t } = useTranslation();
  const stats = t("stats", { returnObjects: true });

  return (
    <section className="stats-section">
      <div className="section-container stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stats-card">
            <p className="stats-value">{stat.value}</p>
            {stat.before && <p className="stats-before">{stat.before}</p>}
            <p className="stats-label">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
