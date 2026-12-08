import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import "../styles/ContactSection.css";

export const ContactSection = () => {
  const { t } = useTranslation();

  const contactInfo = [
    {
      icon: <Mail className="contact-icon" aria-hidden="true" />,
      title: "Email",
      value: "rossidouradoleonardo@gmail.com",
      href: "mailto:rossidouradoleonardo@gmail.com",
    },
    {
      icon: <Linkedin className="contact-icon" aria-hidden="true" />,
      title: "LinkedIn",
      value: "in/leo-rossi-dourado",
      href: "https://www.linkedin.com/in/leo-rossi-dourado/",
    },
    {
      icon: <Github className="contact-icon" aria-hidden="true" />,
      title: "GitHub",
      value: "leorossi08",
      href: "https://github.com/leorossi08",
    },
    {
      icon: <Phone className="contact-icon" aria-hidden="true" />,
      title: "WhatsApp",
      value: "+55 (16) 99205-5788",
      href: "https://wa.me/5516992055788",
    },
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <h2 className="contact-heading">{t("contactTitle")}</h2>

        <p className="contact-description">{t("contactDescription")}</p>

        <div className="contact-grid">
          {contactInfo.map((item, index) => (
            <a
              key={index}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card card-hover"
            >
              <div className="contact-icon-wrap">{item.icon}</div>
              <h3 className="contact-card-title">{item.title}</h3>
              <p className="contact-card-value">{item.value}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
