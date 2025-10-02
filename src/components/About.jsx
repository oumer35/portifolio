import React from 'react'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>Hello! I'm Oumer Adem, a passionate frontend developer with 5 years of experience creating modern, responsive websites and web applications. I specialize in HTML, CSS, JavaScript, and React.</p>
            <p>I believe in writing clean, efficient code and creating intuitive user experiences. When I'm not coding, you can find me hiking, reading tech blogs, or contributing to open-source projects.</p>
            <p>My goal is to leverage my skills to help businesses grow and succeed in the digital world. I'm constantly learning new technologies and techniques to stay at the forefront of web development.</p>
            <div className="about-stats">
              <div className="stat-box">
                <i className="fas fa-code"></i>
                <h3>1+ Years</h3>
                <p>Experience</p>
              </div>
              <div className="stat-box">
                <i className="fas fa-chart-line"></i> 
                <h3>5+ Years Business related</h3>
                <p>Experience</p>
              </div>
              <div className="stat-box">
                <i className="fas fa-seedling"></i> 
                <h3>10+ Years on Environment</h3>
                <p>Experience</p>
              </div>
              <div className="stat-box">
                <i className="fas fa-project-diagram"></i>
                <h3>5+ Projects</h3>
                <p>Completed</p>
              </div>
              <div className="stat-box">
                <i className="fas fa-users"></i>
                <h3>30+ Clients</h3>
                <p>Satisfied</p>
              </div>
              <div className="stat-box">
                <i className="fas fa-award"></i>
                <h3>12 Awards</h3>
                <p>Received</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About