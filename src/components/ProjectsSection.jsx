import { ArrowRight, Github } from "lucide-react";
import { useTranslation } from "react-i18next";

// Dados que não mudam com o idioma. A ordem segue a de "projectList" nos arquivos de tradução.
const featuredData = [
  {
    image: "/projects/fraud-architecture.png",
    imageFit: "contain",
    githubUrl: "https://github.com/leorossi08/atf-challenge-fraud-detection",
  },
  {
    image: "/projects/cmapss-turbofan.jpg",
    githubUrl: "https://github.com/leorossi08/cmapss-turbofan-predictive-maintenance",
  },
  {},
  {},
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
    image: "/projects/blockbuster-crud.jpg",
    githubUrl: "https://github.com/leorossi08/BlockbusterCRUD-SpringBoot",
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
  <div className="flex flex-wrap gap-2 mb-4">
    {tags.map((tag, i) => (
      <span
        key={i}
        className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
      >
        {tag}
      </span>
    ))}
  </div>
);

const GithubLink = ({ url }) =>
  url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub"
      className="text-foreground/80 hover:text-primary transition-colors duration-300"
    >
      <Github size={20} />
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
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          <span className="text-primary">{t("featuredProjects")}</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          {t("projectsDescription")}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featured.map((project, i) => (
            <div
              key={i}
              className={`group bg-card rounded-lg overflow-hidden shadow-xs card-hover flex flex-col text-left ${
                i === 0 ? "md:col-span-2" : ""
              }`}
            >
              {project.image && (
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className={
                      project.imageFit === "contain"
                        ? "w-full bg-white object-contain p-2"
                        : "w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105"
                    }
                  />
                </div>
              )}
              <div className="p-6 flex flex-col flex-1">
                <Tags tags={project.tags} />
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                <div className="mt-auto">
                  <GithubLink url={project.githubUrl} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-semibold mt-16 mb-6 text-center">
          {t("otherProjectsTitle")}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {others.map((project, i) => (
            <div key={i} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover flex flex-col text-left">
              {project.image && (
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="p-5 flex flex-col flex-1">
                <h4 className="font-semibold mb-1">{project.title}</h4>
                <p className="text-muted-foreground text-sm mb-3">{project.description}</p>
                <div className="mt-auto flex items-center justify-between gap-2">
                  <span className="text-xs text-muted-foreground">{project.tags.join(" · ")}</span>
                  <GithubLink url={project.githubUrl} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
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
