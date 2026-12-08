import { useTranslation } from "react-i18next";
import "../styles/SkillsSection.css";

// core: habilidades principais, mostradas com chip preenchido.
// sub: serviços da AWS, em chip de contorno logo depois do chip AWS.
const groups = [
  {
    key: "data",
    skills: [
      { name: "Python", core: true },
      { name: "SQL", core: true },
      { name: "AWS", core: true },
      { name: "S3", sub: true },
      { name: "Athena", sub: true },
      { name: "Lake Formation", sub: true },
      { name: "Glue", sub: true },
      { name: "EventBridge", sub: true },
      { name: "SQS/SNS", sub: true },
      { name: "CloudWatch", sub: true },
      { name: "ETL/ELT" },
      { name: "PostgreSQL" },
      { name: "MySQL" },
    ],
  },
  {
    key: "backend",
    skills: [
      { name: "FastAPI" },
      { name: "Java" },
      { name: "Spring Boot" },
      { name: "Django" },
      { name: "Apache Kafka" },
      { name: "AWS Lambda" },
      { name: "Docker" },
      { name: "Kubernetes" },
      { name: "pytest / JUnit" },
      { name: "Git" },
    ],
  },
  {
    key: "frontend",
    skills: [{ name: "React" }, { name: "JavaScript" }, { name: "HTML / CSS" }],
  },
  {
    key: "ml",
    skills: [
      { name: "scikit-learn" },
      { name: "Pandas" },
      { name: "PyTorch" },
      { name: "LightGBM / XGBoost" },
    ],
  },
];

export const SkillsSection = () => {
  const { t } = useTranslation();

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <h2 className="skills-heading">{t("mySkills")}</h2>

        <div className="skills-groups">
          {groups.map((group) => (
            <div key={group.key} className="skills-group">
              <h3 className="skills-group-title">{t(`skillCategories.${group.key}`)}</h3>
              <ul className="skills-chips">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className={
                      skill.core ? "skills-chip skills-chip--core" : "skills-chip"
                    }
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
