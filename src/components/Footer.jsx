import { FaEnvelope, FaGithub, FaLinkedin, FaHeart, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <h2>MyPortfolio.</h2>

      <p>
        Building creative and meaningful web experiences.
      </p>

      <div className="footer-socials">
        <a href="mailto:kavipriya0100@gmail.com"> 
          <FaEnvelope />
        </a>
        
        <a href="https://github.com/priyakk30" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>

        <a href="https://www.linkedin.com/in/kavipriya-g-kk" target="_blank" rel="noreferrer">
          <FaLinkedin />
        </a>

        <a href="https://www.instagram.com/codingweb.dev" target="_blank" rel="noreferrer">
          <FaInstagram />
        </a>

      </div>

      <div className="footer-line"></div>

      <p className="copyright">
        © {new Date().getFullYear()} MyPortfolio. Made with{" "}
        <FaHeart className="heart-icon" /> by Your Name.
      </p>

    </footer>
  );
}

export default Footer;