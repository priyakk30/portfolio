import { FaArrowRight } from "react-icons/fa";

function Home() {
    return (
        <section className="home">
            <div className="home-content">
                <p className="welcome">WELCOME TO MY PORTFOLIO</p>
                <h1>Hi, I'm <span>Kavipriya</span></h1>
                <h2>Full-Stack Web Developer</h2>
                <p className="home-description">I'm a passionate Full-Stack Web Developer who loves creating beautiful, responsive and user-friendly websites using modern web technologies. 
                    I work with frontend and backend technologies to create complete web solutions.
                </p>
                <div className="home-buttons">
                    <a href="#contact" className="primary-btn">Contact Me</a>
                    <a href="#projects" className="secondary-btn">View Projects</a>

                </div>
            </div>
        </section>
    );
}

export  default Home;