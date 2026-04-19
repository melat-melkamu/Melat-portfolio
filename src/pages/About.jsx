import React from "react";
import "./About.css";

function About() {
  // Generate 50 random stars
  const stars = Array.from({ length: 50 }).map((_, i) => {
    const xStart = `${Math.random() * 100}%`;
    const yStart = `${Math.random() * 100}%`;
    const xMid = `${Math.random() * 100}%`;
    const yMid = `${Math.random() * 100}%`;
    const xEnd = `${Math.random() * 100}%`;
    const yEnd = `${Math.random() * 100}%`;
    const duration = `${5 + Math.random() * 15}s`;
    return (
      <span
        key={i}
        style={{
          "--xStart": xStart,
          "--yStart": yStart,
          "--xMid": xMid,
          "--yMid": yMid,
          "--xEnd": xEnd,
          "--yEnd": yEnd,
          animationDuration: duration,
        }}
      ></span>
    );
  });

  return (
    <div className="about-wrapper">
      <div className="stars">{stars}</div>

      <div className="about-container">
        <h1 className="about-name">Melat Melkamu</h1>
        <h2 className="about-role">3rd Year Computer Science Student</h2>
        <p className="about-description">
          I am a third-year Computer Science student passionate about web
          development and modern technologies. I am eager to learn, create
          amazing web projects, and explore modern software solutions.
        </p>

        <div className="skills-section">
          <h3 className="skills-title">Technical Skills</h3>
          <div className="skills-grid">
            <div className="skill-box">HTML</div>
            <div className="skill-box">CSS</div>
            <div className="skill-box">JavaScript</div>
            <div className="skill-box">React</div>
            <div className="skill-box">Python</div>
            <div className="skill-box">Django</div>
          </div>
        </div>
      </div>

      <footer className="footer">© 2026 Melat Melkamu</footer>
    </div>
  );
}

export default About;
