import React from 'react'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "E-commerce Dashboard",
      description: "Advanced dashboard for e-commerce analytics with real-time data visualization.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
      tags: ["React", "Redux", "Chart.js"],
      liveDemo: "#",
      sourceCode: "#"
    },
    {
      id: 2,
      title: "Travel Planning App",
      description: "Comprehensive travel application with itinerary planning and destination guides.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
      tags: ["Vue.js", "Firebase", "Google Maps API"],
      liveDemo: "#",
      sourceCode: "#"
    },
    {
      id: 3,
      title: "Fitness Tracker",
      description: "Mobile-first fitness application with workout planning and progress tracking.",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
      tags: ["React Native", "Node.js", "MongoDB"],
      liveDemo: "#",
      sourceCode: "#"
    }
  ]

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>My Projects</h2>
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="project-tag">{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.liveDemo} className="btn">Live Demo</a>
                  <a href={project.sourceCode} className="btn btn-outline">Source Code</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects