
import "./Skills.css";

function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      number: "01",
      skills: ["HTML", "CSS", "JavaScript", "React", "Responsive Design"],
    },
    {
      title: "Backend Development",
      number: "02",
      skills: ["MySQL"],
    },
    {
      title: "Tools & Technologies",
      number: "03",
      skills: ["GitHub", "VS Code", "Figma", "Git"],
    },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="skills-heading">
        <p className="section-label">✦ WHAT I KNOW</p>
        <h2>MY <span>SKILLS.</span></h2>
        <p className="skills-description">
          Technologies and tools I use to bring ideas to life
          and build modern web experiences.
        </p>
      </div>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <div className="skill-card" key={category.number}>
            <div className="skill-card-top">
              <span className="skill-number">{category.number}</span>
              <span className="skill-icon">✦</span>
            </div>

            <h3>{category.title}</h3>

            <div className="skill-tags">
              {category.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;

