import { useTranslation } from "react-i18next";
import "../styles/SkillsSection.css";

const groups = [
  {
    key: "data",
    skills: [
      { name: "Python" },
      { name: "SQL" },
      { name: "AWS" },
      { name: "S3" },
      { name: "Athena" },
      { name: "Lake Formation" },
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
      { name: "AWS Glue" },
      { name: "EventBridge" },
      { name: "SQS/SNS" },
      { name: "CloudWatch" },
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
