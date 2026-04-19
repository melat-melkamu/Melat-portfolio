
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaInstagram, FaTelegram } from "react-icons/fa";
import "./Home.css";
import myPhoto from "../assets/melat.jpg";

function Home() {
  return (
    <div className="home-wrapper">
      
     
      <div className="hero">
        <div className="stars"></div>

        <div className="hero-container">
          
         
          <div className="hero-text">
            <h1 className="hero-name highlight">Melat Melkamu</h1>

            <h3 className="hero-role moving-role">
              3rd Year Computer Science Student
            </h3>

            <p className="hero-description">
              I am a third-year Computer Science student passionate about web development and modern technologies.
            </p>
            <p className="hero-description">
              This portfolio showcases my skills and readiness for internship opportunities.
            </p>

            <Link to="/contact" className="contact-btn">
              Contact Me
            </Link>
          </div>

          
          <div className="hero-photo-container">
            <img
              src={myPhoto}
              alt="Melat"
              className="hero-photo"
            />
          </div>
        </div>
      </div>

      
      <footer className="footer">
        <div className="social-icons">
          <a href="https://github.com/YOUR_USERNAME" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>

          <a href="https://linkedin.com/in/YOUR_USERNAME" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>

          <a href="https://instagram.com/YOUR_USERNAME" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>

          <a href="https://t.me/YOUR_USERNAME" target="_blank" rel="noreferrer">
            <FaTelegram />
          </a>
        </div>
        <p style={{ color: "#fff", marginLeft: "20px" }}>© 2026</p>
      </footer>

    </div>
  );
}

export default Home;
