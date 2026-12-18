import { useState } from "react";

import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaPaperPlane
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const subject = encodeURIComponent(
      "Portfolio Contact from " + formData.name
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href =
      `mailto:YOUR_EMAIL@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section className="contact" id="contact">

      <div className="contact-container">

        <div className="contact-heading">
          <p>GET IN TOUCH</p>
          <h2>Contact <span>Me</span></h2>
          <p>
            Have an opportunity or project in mind?
            I'd love to hear from you.
          </p>
        </div>

        <div className="contact-content">

          <div className="contact-info">

            <h3>Let's Connect!</h3>

            <p>
              I'm interested in web development opportunities
              and professional collaborations.
            </p>

            <div className="contact-item">
              <FaEnvelope />
              <a href="mailto:kavipriya0100@gmail.com"
              >
                Email me
              </a>
            </div>

            <div className="contact-item">
              <FaGithub />
              <a href="https://github.com/priyakk30"
                 target="_blank"
                 rel="noreferrer">
                GitHub Profile
              </a>
            </div>

            <div className="contact-item">
              <FaLinkedin />
              <a href="https://www.linkedin.com/in/kavipriya-g-kk"
                 target="_blank"
                 rel="noreferrer">
                LinkedIn Profile
              </a>
            </div>
            <div className="contact-item">
              <FaInstagram />
              <a href="https://www.instagram.com/codingweb.dev"
                 target="_blank"
                 rel="noreferrer">
                Instagram Profile
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">
              Send Message <FaPaperPlane />
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;