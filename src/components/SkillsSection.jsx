import { useTranslation } from "react-i18next";
import "../styles/SkillsSection.css";

const groups = [
  {
    key: "data",
    skills: [
      { name: "Python" },
      { name: "ETL/ELT" },
      { name: "scikit-learn" },
      { name: "Pandas" },
      { name: "PyTorch" },
      { name: "LightGBM / XGBoost" },
    ],
  },
  {
    key: "databases",
    skills: [{ name: "SQL" }, { name: "PostgreSQL" }, { name: "MySQL" }],
  },
  {
    key: "aws",
    skills: [
      { name: "S3" },
      { name: "Athena" },
      { name: "Lake Formation" },
      { name: "Glue" },
      { name: "Lambda" },
      { name: "EventBridge" },
      { name: "SQS/SNS" },
      { name: "CloudWatch" },
    ],
  },
  {
    key: "backend",
    skills: [
      { name: "Python" },
      { name: "FastAPI" },
      { name: "Java" },
      { name: "Spring Boot" },
      { name: "Django" },
      { name: "Apache Kafka" },
      { name: "pytest / JUnit" },
    ],
  },
  {
    key: "devops",
    skills: [
      { name: "Docker" },
      { name: "Kubernetes" },
      { name: "GitHub Actions" },
      { name: "Git" },
    ],
  },
  {
    key: "frontend",
    skills: [{ name: "React" }, { name: "JavaScript" }, { name: "HTML" }, { name: "CSS" }],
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
                    className="skills-chip"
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
