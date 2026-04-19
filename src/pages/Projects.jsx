import React from "react";
import "./Projects.css";

function Projects() {
  return (
    <div className="projects-wrapper">
      {/* ⭐ Moving Stars Background */}
      <div className="stars"></div>

      {/* Main container that allows vertical scrolling */}
      <div className="scroll-container">
        
        <h1 className="projects-title">My Projects</h1>

        {/* PROJECTS GRID */}
        <div className="projects-grid">
          
          {/* Project 1: FarmChain */}
          <div className="project-card">
            <img src="https://as2.ftcdn.net/v2/jpg/05/93/03/35/1000_F_593033504_uEj4If5s1tCj4egf9uPrP0PeHURH1EAF.jpg" alt="FarmChain Market" />
            <div className="card-content">
              <h3>FarmChain Market</h3>
              <p>Blockchain-based farm product marketplace system.</p>
            </div>
          </div>

          {/* Project 2: Supermarket System */}
          <div className="project-card">
            <img src="https://tse1.mm.bing.net/th/id/OIP.Tj1kfDcPIUQtFNxbmzDwpQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Supermarket System" />
            <div className="card-content">
              <h3>Supermarket System</h3>
              <p>Inventory & sales management using React & MySQL.</p>
            </div>
          </div>

          {/* Project 3: Ethio-Academy */}
          <div className="project-card">
            <img 
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Modern Digital Classroom for Ethio-Academy" 
            />
            <div className="card-content">
              <h3>Ethio-Academy</h3>
              <p>A robust student enrollment system built with Python and Django.</p>
            </div>
          </div>

        </div> {/* End Projects Grid */}


        {/* FOOTER */}
        <footer className="footer">
          <p>© 2026 Melat Portfolio | All Rights Reserved</p>
        </footer>

      </div> {/* End Scroll Container */}
    </div> /* End Projects Wrapper */
  );
}

export default Projects;