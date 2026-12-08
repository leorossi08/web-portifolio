import { useState } from "react";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import "../styles/SkillsSection.css";

const skills = [
  { name: "Python", category: "data" },
  { name: "SQL", category: "data" },
  { name: "AWS S3", category: "data" },
  { name: "AWS Athena", category: "data" },
  { name: "AWS Lake Formation", category: "data" },
  { name: "AWS Glue", category: "data" },
  { name: "AWS Lambda", category: "data" },
  { name: "AWS EventBridge", category: "data" },
  { name: "AWS SQS/SNS", category: "data" },
  { name: "CloudWatch", category: "data" },
  { name: "ETL/ELT", category: "data" },
  { name: "PostgreSQL", category: "data" },
  { name: "MySQL", category: "data" },

  { name: "FastAPI", category: "backend" },
  { name: "Java", category: "backend" },
  { name: "Spring Boot", category: "backend" },
  { name: "Django", category: "backend" },
  { name: "Apache Kafka", category: "backend" },
  { name: "Docker", category: "backend" },
  { name: "Kubernetes", category: "backend" },
  { name: "pytest / JUnit", category: "backend" },
  { name: "Git", category: "backend" },

  { name: "React", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "HTML / CSS", category: "frontend" },

  { name: "scikit-learn", category: "ml" },
  { name: "Pandas", category: "ml" },
  { name: "PyTorch", category: "ml" },
  { name: "LightGBM / XGBoost", category: "ml" },
];

const categories = ["all", "data", "backend", "frontend", "ml"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const { t } = useTranslation();

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <h2 className="skills-heading">{t("mySkills")}</h2>

        <div className="skills-filters">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={cn(
                "skills-filter-btn",
                activeCategory === category && "skills-filter-btn--active"
              )}
            >
              {t(`skillCategories.${category}`)}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {filteredSkills.map((skill, key) => (
            <div key={key} className="skills-card card-hover">
              <h3 className="skills-card-title">{skill.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
