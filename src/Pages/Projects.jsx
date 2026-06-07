import React from 'react'


function Projects() {

  const projects = [
    {
      title: "Portfolio Website",
      desc: "Modern React Portfolio Website",
      image: "/images/logo1.png"
    },
    {
      title: "Library Management",
      desc: "MERN Stack Library System",
      image: "/images/logo2.png"
    },
    {
      title: "BMD IT Services",
      desc: "Company Portfolio Website",
      image: "/images/logo3.png"
    }
  ];

  return (
    <section className="projects" id="projects">

      <h2>My Projects</h2>

      <div className="project-grid">

        {projects.map((project,index)=>(
          <div className="project-card" key={index}>

            <img
              src={project.image}
              alt={project.title}
            />

            <div className="project-content">
              <h3>{project.title}</h3>

              <p>{project.desc}</p>

              <button>
                View Project
              </button>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;
