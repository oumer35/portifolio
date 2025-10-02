import React from 'react'

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <a href="#" className="footer-logo">Oumer<span>Dev</span></a>
          <p>Creating exceptional digital experiences through clean code and thoughtful design.</p>
          <ul className="footer-links">
            <li><a href="#hero">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <div className="social-icons">
            <a href="#"><i className="fab fa-github"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-dribbble"></i></a>
          </div>
          <div className="copyright">
            &copy; 2025 Oumer Adem. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer