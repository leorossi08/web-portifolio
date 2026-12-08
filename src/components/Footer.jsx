import { ArrowUp } from "lucide-react";
import { useTranslation } from "react-i18next";
import "../styles/Footer.css";

export const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="site-footer">
      <p className="site-footer-text">
        &copy; {new Date().getFullYear()} Léo Rossi. {t("footer")}
      </p>
      <a href="#hero" className="site-footer-top-btn" aria-label="Back to top">
        <ArrowUp size={20} />
      </a>
    </footer>
  );
};
