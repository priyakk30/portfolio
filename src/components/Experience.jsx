function Experience() {
  return (
    <section className="experience" id="experience">

      <div className="experience-container">

        <div className="experience-heading">
          <p>MY JOURNEY</p>
          <h2>Experience & <span>Education</span></h2>
        </div>

        <div className="timeline">

          {/* Internship */}

          <div className="timeline-item">

            <div className="timeline-dot"></div>

            <div className="timeline-card">

              <span className="timeline-label">
                Internship
              </span>

              <h3>Full-Stack Development Intern</h3>

              <h4>2 Months</h4>

              <p>
                Completed a two-month full-stack development
                internship where I gained practical experience
                in frontend and backend development.
              </p>

              <p>
                Worked with HTML, CSS, JavaScript, React and
                Python, and learned GitHub and deployment.
              </p>

            </div>
          </div>

          {/* Education */}

          <div className="timeline-item">

            <div className="timeline-dot"></div>

            <div className="timeline-card">

              <span className="timeline-label">
                Education
              </span>

              <h3>B.Com Computer Applications</h3>

              <h4>Graduation</h4>

              <p>
                Completed Bachelor of Commerce in Computer
                Applications, developing knowledge of
                commerce and computer applications.
              </p>

            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Experience;