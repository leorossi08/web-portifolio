import { Brain, Briefcase, Code, Database } from "lucide-react";
import { useTranslation } from "react-i18next";
import "../styles/AboutSection.css";

const FOCUS_AREAS = [
  {
    key: "dataEngineering",
    titleKey: "dataEngineering",
    descKey: "dataEngineeringDesc",
    Icon: Database,
  },
  {
    key: "softwareEngineering",
    titleKey: "softwareEngineering",
    descKey: "softwareEngineeringDesc",
    Icon: Code,
  },
  {
    key: "machineLearningAi",
    titleKey: "machineLearningAi",
    descKey: "machineLearningAiDesc",
    Icon: Brain,
  },
  {
    key: "productLeadership",
    titleKey: "productLeadership",
    descKey: "productLeadershipDesc",
    Icon: Briefcase,
  },
];

export const AboutSection = () => {
  const { t, i18n } = useTranslation();

  const isPt = i18n.language && i18n.language.startsWith("pt");
  const cvFile = isPt ? "/LeonardoRossi.pdf" : "/LeonardoRossi_english.pdf";
  const cvDownloadName = isPt ? "LeonardoRossi.pdf" : "LeonardoRossi_English.pdf";
  const timeline = t("timeline", { returnObjects: true });
  const [headingFirst, ...headingRest] = t("aboutMe").split(" ");

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <h2 className="about-heading">
          {headingFirst}{" "}
          <span className="about-heading-accent">{headingRest.join(" ")}</span>
        </h2>

        <div className="about-grid">
          <div className="about-bio">
            <h3 className="about-bio-title">{t("aboutTitle")}</h3>

            <p className="about-bio-text">{t("aboutBio1")}</p>

            <p className="about-bio-text">{t("aboutBio2")}</p>

            <div className="about-actions">
              <a href="#contact" className="cosmic-button">
                {t("getInTouch")}
              </a>

              <a
                href={cvFile}
                download={cvDownloadName}
                className="about-cv-button"
              >
                {t("downloadCv")}
              </a>
            </div>
          </div>

          <div className="about-cards">
            {FOCUS_AREAS.map(({ key, titleKey, descKey, Icon }) => (
              <article key={key} className="about-card gradient-border card-hover">
                <div className="about-card-content">
                  <div className="about-card-icon-wrap" aria-hidden="true">
                    <Icon className="about-card-icon" />
                  </div>
                  <div className="about-card-body">
                    <h4 className="about-card-title">{t(titleKey)}</h4>
                    <p className="about-card-desc">{t(descKey)}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <h3 className="about-timeline-title">{t("timelineTitle")}</h3>
        <ol className="about-timeline">
          {timeline.map((item, i) => (
            <li key={i} className="about-timeline-item">
              <span className="about-timeline-dot" aria-hidden="true" />
              {item.date && (
                <p className="about-timeline-date">{item.date}</p>
              )}
              <h4 className="about-timeline-heading">
                {item.title}{" "}
                <span className="about-timeline-role">· {item.role}</span>
              </h4>
              <p className="about-timeline-text">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
