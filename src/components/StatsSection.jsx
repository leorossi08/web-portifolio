import { useTranslation } from "react-i18next";

export const StatsSection = () => {
  const { t } = useTranslation();
  const stats = t("stats", { returnObjects: true });

  return (
    <section className="py-12 px-4 relative">
      <div className="container mx-auto max-w-5xl grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-card rounded-lg p-5 text-center shadow-xs">
            <p className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</p>
            <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
