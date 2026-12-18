import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      title: "Task Management",
      image: "/projects/task.png",
      description:
        "A full-stack task management application with user authentication, task creation, editing, deletion and tracking.",
      technologies: "React, Node.js, Express.js, MongoDB",
      github: "https://github.com/priyakk30/task-management-app",
      demo: "https://frontend-react-black-rho.vercel.app"
    },
    {
      title: "Tic-Tac-Toe Game",
      image: "/projects/tictactoe.png",
      description:
        "An interactive multiplayer Tic-Tac-Toe game with real-time communication using Socket.IO.",
      technologies: "React, Node.js, Socket.IO",
      github: "https://github.com/priyakk30/TicTacToe-App",
      demo: "https://tic-tac-toe-app-delta-ten.vercel.app"
    },
    {
      title: "New Business",
      image: "/projects/new-business.png",
      description:
        "A business website developed using modern web technologies to create an attractive and user friendly online presence.",
      technologies: "React, Node.js, Express.js",
      github: "https://github.com/priyakk30/New-business",
      demo: "https://new-business-neon.vercel.app"
    },
    {title: "Expense Tracker",
      image: "/projects/expensetracker.png",
      description:
        "A full-stack Expense tracker website with user authentication, add expenses and income, edit transaction, delete transaction and track expenses.",
      technologies: "React, Node.js, Express.js, MongoDB",
      github: "https://github.com/priyakk30/expense-tracker",
      demo: "https://frontend-ten-inky-uh5ickmy64.vercel.app"
    }
  ];

  return (
    <section className="projects" id="projects">

      <div className="projects-container">

        <div className="projects-heading">
          <p>MY RECENT WORK</p>
          <h2>My <span>Projects</span></h2>
          <p>Some projects I have built using web technologies.</p>
        </div>

        <div className="projects-grid">

          {projects.map((project, index) => (
            <div className="project-card" key={index}>

              <div className="project-number">
                0{index + 1}
              </div>
              <img src={project.image} alt={project.title} className="project-image" />
              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <p className="project-tech">
                {project.technologies}
              </p>

              <div className="project-links">

                <a href={project.github}
                   target="_blank"
                   rel="noreferrer">
                  <FaGithub /> GitHub
                </a>

                <a href={project.demo}
                   target="_blank"
                   rel="noreferrer">
                  <FaExternalLinkAlt /> Live Demo
                </a>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;