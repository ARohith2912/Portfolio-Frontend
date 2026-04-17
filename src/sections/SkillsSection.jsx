import { useEffect, useState } from "react";
import API from "../api/axios";
import "./Skills.css";

function SkillsSection() {
  const [skills, setSkills] = useState([]);

 
  useEffect(() => {
    API.get("/skills/user/1")
      .then(res => setSkills(res.data ))
      .catch(err => console.error(err));
  }, []);
const uniqueSkills = skills.filter(
  (skill, index, self) =>
    index === self.findIndex(s => s.name === skill.name)
);

const mid = Math.floor(uniqueSkills.length / 2);
const leftSkills = uniqueSkills.slice(0, mid+1);
const rightSkills = uniqueSkills.slice(mid);


  return (
    <section id="skills" className="skills-section container py-5">

      <h2 className="section-title text-center mb-5">Skills</h2>

      <div className="row ">
  {/* LEFT COLUMN */}
  <div className="col-md-6">
    {leftSkills.map(skill => (
      <div 
        key={skill.id} 
        className="skill-card mb-4"
        data-aos="fade-up"
      >
        <div className="d-flex justify-content-between align-items-center mb-2">
          <div className="d-flex align-items-left gap-2">
            <span className="skill-icon">{getIcon(skill.name)}</span>
            <span className="skill-name">{skill.name}</span>
          </div>
          <span className="skill-percent">{skill.level}%</span>
        </div>

        <div className="progress">
          <div
            className="progress-bar animated-bar"
            style={{ width: `${skill.level}%` }}
          ></div>
        </div>
      </div>
    ))}
  </div>

  {/* RIGHT COLUMN */}
  <div className="col-md-6">
    {rightSkills.map(skill => (
      <div 
        key={skill.id} 
        className="skill-card mb-4"
        data-aos="fade-up"
      >
        <div className="d-flex justify-content-between align-items-center mb-2">
          <div className="d-flex align-items-left gap-2">
            <span className="skill-icon">{getIcon(skill.name)}</span>
            <span className="skill-name">{skill.name}</span>
          </div>
          <span className="skill-percent">{skill.level}%</span>
        </div>

        <div className="progress">
          <div
            className="progress-bar animated-bar"
            style={{ width: `${skill.level}%` }}
          ></div>
        </div>
      </div>
    ))}
  </div>

</div>

    </section>
  );
}

/* 🔥 ICON MAPPER */
const getIcon = (name) => {
  const icons = {
    "Java": "☕",
    "Spring Boot": "🌱",
    "MySQL": "🗄️",
    "Hibernate": "📦",
    "REST APIs": "🔗",
    "JavaScript": "⚡",
    "Git": "📂",
    "Docker": "🐳",
    "HTML5": "🌐",
    "CSS3": "🎨",
    "Postman": "🚀",
    "React": "⚛️"
  };

  return icons[name] || "💻";
}

export default SkillsSection;