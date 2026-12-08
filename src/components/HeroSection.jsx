import { ArrowDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { BrazilFlag, EUFlag } from "./Flags";
import "../styles/HeroSection.css";

export const HeroSection = () => {
  const { t, i18n } = useTranslation();
  const isPt = i18n.language && i18n.language.startsWith("pt");
  const cvFile = isPt ? "/LeonardoRossi.pdf" : "/LeonardoRossi_english.pdf";
  const cvDownloadName = isPt ? "LeonardoRossi.pdf" : "LeonardoRossi_English.pdf";

  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="fade-in">{t("greeting")}</span>
            <span className="hero-title-primary fade-in-delay-1">
              {" "}
              {t("name")}
            </span>
            <span className="hero-title-last fade-in-delay-2">
              {" "}
              {t("lastName")}
            </span>
          </h1>

          <p className="hero-role fade-in-delay-3">
            {t("role")} <span className="hero-stack">| {t("stackLine")}</span>
          </p>

          <p className="hero-description fade-in-delay-3">
            {t("description")}
          </p>

          <div className="hero-status fade-in-delay-3">
            <p>{t("openToWork")}</p>
            <p className="hero-citizenship-pill">
              <span>{t("citizenshipLabel")}</span>
              <span className="hero-citizenship-item">
                <BrazilFlag />
                <span>{t("citizenshipBr")}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="hero-citizenship-item">
                <EUFlag />
                <span>{t("citizenshipEu")}</span>
              </span>
            </p>
          </div>

          <div className="hero-actions fade-in-delay-4">
            <a href="#projects" className="cosmic-button">
              {t("viewWork")}
            </a>
            <a
              href={cvFile}
              download={cvDownloadName}
              className="outline-button"
            >
              {t("downloadCv")}
            </a>
            <a
              href="https://www.linkedin.com/in/leo-rossi-dourado/"
              target="_blank"
              rel="noopener noreferrer"
              className="outline-button"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <span className="hero-scroll-label">{t("scroll")}</span>
        <ArrowDown className="hero-scroll-icon" aria-hidden="true" />
      </div>
    </section>
  );
};
