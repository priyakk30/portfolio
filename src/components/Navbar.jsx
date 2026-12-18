import { FaEnvelope, FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

function Navbar(){
    return (
        <nav className="navbar">
            <h2 className="logo">MyPortfolio.</h2>

            <ul className="nav-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>

            <div className="social-icons">
                <a href="mailto:kavipriya0100@gmail.com"><FaEnvelope /></a>
                <a href="https://github.com/priyakk30" target="_blank" rel="noreferrer"><FaGithub /></a>
                <a href="https://www.linkedin.com/in/kavipriya-g-kk" target="_blank" rel="noreferrer"><FaLinkedin /></a>
                <a href="https://www.instagram.com/codingweb.dev" target="_blank" rel="noreferrer"><FaInstagram /></a>
            </div>
        </nav>
    );
}

export default Navbar;