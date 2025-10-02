import React from 'react'

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>My Skills</h2>
        <div className="skills-container">
          <div className="skill-card">
            <i className="fas fa-laptop-code"></i>
            <h3>Frontend Development</h3>
            <ul className="skill-list">
              <li>HTML5 & CSS3 <span className="skill-level">Expert</span></li>
              <li>JavaScript (ES6+) <span className="skill-level">Expert</span></li>
              <li>React.js <span className="skill-level">Advanced</span></li>
              <li>Vue.js <span className="skill-level">Intermediate</span></li>
              <li>Responsive Design <span className="skill-level">Expert</span></li>
            </ul>
          </div>
          <div className="skill-card">
            <i className="fas fa-server"></i>
            <h3>Backend & Tools</h3>
            <ul className="skill-list">
              <li>Node.js <span className="skill-level">Intermediate</span></li>
              <li>Express.js <span className="skill-level">Intermediate</span></li>
              <li>RESTful APIs <span className="skill-level">Advanced</span></li>
              <li>Git & GitHub <span className="skill-level">Expert</span></li>
              <li>Webpack <span className="skill-level">Intermediate</span></li>
            </ul>
          </div>
          <div className="skill-card">
            <i className="fas fa-paint-brush"></i>
            <h3>Design & CMS</h3>
            <ul className="skill-list">
              <li>UI/UX Design <span className="skill-level">Advanced</span></li>
              <li>Figma <span className="skill-level">Intermediate</span></li>
              <li>WordPress <span className="skill-level">Advanced</span></li>
              <li>Shopify <span className="skill-level">Intermediate</span></li>
              <li>Bootstrap <span className="skill-level">Expert</span></li>
            </ul>
          </div>
          <div className="skill-card">
            <i className="fas fa-user-friends"></i>
            <h3>Social Studies</h3>
            <ul className="skill-list">
              <li>Project Planning & Management <span className="skill-level">MA</span></li>
              <li>Urban Environment & Climate Change Management <span className="skill-level">Ms.c</span></li>
              <li>Economics <span className="skill-level">BA</span></li>
              <li>Accounting <span className="skill-level">Diploma</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills