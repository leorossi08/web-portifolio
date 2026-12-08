import { ArrowRight, Github } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import "../styles/ProjectsSection.css";

// Dados que não mudam com o idioma. A ordem segue a de "projectList" nos arquivos de tradução.
const featuredData = [
  {
    image: "/projects/fraud-detection.jpg",
    githubUrl: "https://github.com/leorossi08/atf-challenge-fraud-detection",
  },
  {
    image: "/projects/cmapss-turbofan.jpg",
    githubUrl: "https://github.com/leorossi08/cmapss-turbofan-predictive-maintenance",
  },
  {
    image: "/projects/aws-datalake-athena.jpg",
  },
  {
    image: "/projects/smart-trading-portal.jpg",
  },
  {
    image: "/projects/quest-board.jpg",
    githubUrl: "https://github.com/leorossi08/desafio-taqtile",
  },
];

// Ordem de "otherProjects" nos arquivos de tradução.
const otherData = [
  {
    image: "/projects/brasileirao-analytics.jpg",
    githubUrl: "https://github.com/leorossi08/brazilian-championship-data-analysis",
  },
  {
    image: "/projects/rossi-podas.jpg",
    githubUrl: "https://github.com/leorossi08/web-rossi-tecnologia-em-podas",
  },
  {
    image: "/projects/web-portifolio.jpg",
    githubUrl: "https://github.com/leorossi08/web-portifolio",
  },
];

const Tags = ({ tags }) => (
  <div className="projects-tags">
    {tags.map((tag, i) => (
      <span key={i} className="projects-tag">
        {tag}
      </span>
    ))}
  </div>
);

const GithubLink = ({ url, title }) =>
  url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title} — GitHub`}
      className="projects-github-link"
    >
      <Github size={20} aria-hidden="true" />
    </a>
  ) : null;

export const ProjectsSection = () => {
  const { t } = useTranslation();

  const featured = t("projectList", { returnObjects: true }).map((p, i) => ({
    ...featuredData[i],
    ...p,
  }));
  const others = t("otherProjects", { returnObjects: true }).map((p, i) => ({
    ...otherData[i],
    ...p,
  }));

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <h2 className="projects-heading">{t("featuredProjects")}</h2>

        <p className="projects-description">{t("projectsDescription")}</p>

        <div className="projects-featured-grid">
          {featured.map((project, i) => (
            <article
              key={i}
              className={cn(
                "projects-card card-hover",
                i === 0 && "projects-card--lead"
              )}
            >
              {project.image && (
                <div className="projects-image-wrap">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "projects-image",
                      i === 0 && "projects-image--lead"
                    )}
                  />
                </div>
              )}
              <div className="projects-card-body">
                <Tags tags={project.tags} />
                <h3 className="projects-card-title">{project.title}</h3>
                <p className="projects-card-desc">{project.description}</p>
                <div className="projects-card-footer">
                  <GithubLink url={project.githubUrl} title={project.title} />
                </div>
              </div>
            </article>
          ))}
        </div>

        <h3 className="projects-other-title">{t("otherProjectsTitle")}</h3>
        <div className="projects-other-grid">
          {others.map((project, i) => (
            <article key={i} className="projects-other-card card-hover">
              {project.image && (
                <div className="projects-image-wrap">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="projects-image"
                  />
                </div>
              )}
              <div className="projects-other-body">
                <h4 className="projects-other-card-title">{project.title}</h4>
                <p className="projects-other-card-desc">{project.description}</p>
                <div className="projects-other-footer">
                  <span className="projects-other-tags">
                    {project.tags.join(" · ")}
                  </span>
                  <GithubLink url={project.githubUrl} title={project.title} />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-cta-wrap">
          <a
            className="cosmic-button projects-cta-btn"
            target="_blank"
            href="https://github.com/leorossi08"
            rel="noopener noreferrer"
          >
            {t("checkGithub")} <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
