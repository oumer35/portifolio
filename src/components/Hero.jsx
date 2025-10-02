import React from 'react'

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Hi, I'm Oumer Adem</h1>
            <h2>FullStack Web Developer</h2>
            <p>I create beautiful, responsive websites that deliver exceptional user experiences. Let's build something amazing together!</p>
            <div className="hero-btns">
              <a href="#projects" className="btn">View My Work</a>
              <a href="#contact" className="btn btn-outline">Contact Me</a>
            </div>
            <div className="social-icons">
              <a href="#"><i className="fab fa-github"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-dribbble"></i></a>
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-telegram"></i></a>
            </div>
          </div>
          <div className="hero-image">
            <img src="/oad.jpg" alt="Oumer Adem" className="profile-photo" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero