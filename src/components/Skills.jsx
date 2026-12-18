import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaNodeJs,
  FaDatabase,
  FaGitAlt,
  FaGithub
} from "react-icons/fa";

import { SiExpress, SiMongodb, SiVite } from "react-icons/si";

function Skills() {
  return (
    <section className="skills" id="skills">

      <div className="skills-container">

        <div className="skills-heading">
          <p>MY TECHNICAL KNOWLEDGE</p>
          <h2>My <span>Skills</span></h2>
          <p className="skills-description">
            Technologies and tools I use to build web applications.
          </p>
        </div>

        <div className="skills-grid">

          <div className="skill-card">
            <h3>Frontend Development</h3>

            <div className="skill-item">
              <FaHtml5 className="html-icon" />
              <span>HTML</span>
            </div>

            <div className="skill-item">
              <FaCss3Alt className="css-icon" />
              <span>CSS</span>
            </div>

            <div className="skill-item">
              <FaJs className="js-icon" />
              <span>JavaScript</span>
            </div>

            <div className="skill-item">
              <FaReact className="react-icon" />
              <span>React</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Backend Development</h3>

            <div className="skill-item">
              <FaPython className="python-icon" />
              <span>Python</span>
            </div>

            <div className="skill-item">
              <FaNodeJs className="node-icon" />
              <span>Node.js</span>
            </div>

            <div className="skill-item">
              <SiExpress className="express-icon" />
              <span>Express.js</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Database</h3>

            <div className="skill-item">
              <SiMongodb className="mongo-icon" />
              <span>MongoDB</span>
            </div>

            <div className="skill-item">
              <FaDatabase className="database-icon" />
              <span>Database Management</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Tools & Technologies</h3>

            <div className="skill-item">
              <FaGitAlt className="git-icon" />
              <span>Git</span>
            </div>

            <div className="skill-item">
              <FaGithub className="github-icon" />
              <span>GitHub</span>
            </div>

            <div className="skill-item">
              <SiVite className="vite-icon" />
              <span>Vite</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Skills;