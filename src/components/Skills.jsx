import React from "react";
import "./Skills.css";
import skills from "../data/skills";

const Skills = () => {
  return (
    <section className="skills-section">
      <h2>Skills</h2>

      {skills.map((group, index) => (
        <div key={index} className="skill-category">
          <h3 className="skill-category-title">{group.category}</h3>

          <div className="skill-items">
            {group.items.map((skill, i) => (
              <span key={i} className="skill-chip">
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Skills;
