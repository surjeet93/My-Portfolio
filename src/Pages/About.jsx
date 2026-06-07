import React from 'react'



function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        {/* <div className="about-image">
          <img src="/images/Surjeetpal.jpeg" alt="Surjeet Pal" />
        </div> */}

        <div className="about-content">
          <h2>About Me</h2>

          <p>
            Hi, I'm Surjeet Pal, a passionate MERN Stack Developer.
            I enjoy building modern, responsive, and user-friendly
            web applications using React, Node.js, Express.js,
            and MongoDB.
          </p>

          <p>
            I focus on creating clean UI designs, optimized
            performance, and scalable applications that provide
            great user experiences.
          </p>

          <div className="about-info">
            <div>
              <h3>10+</h3>
              <span>Projects</span>
            </div>

            <div>
              <h3>MERN</h3>
              <span>Stack Developer</span>
            </div>

            <div>
              <h3>100%</h3>
              <span>Responsive</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
