import React from "react";

import Surjeetpal from "../assets/Surjeetpal.jpeg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h3>Hello, I'm</h3>

        <h1>
          Surjeet <span>Pal</span>
        </h1>

        <h2>MERN Stack Developer</h2>

        <p>
          I build responsive and user-friendly web applications using React,
          Node.js, Express.js and MongoDB.
        </p>

        <div className="hero-btns">
          <button className="btn-primary">View Projects</button>

          <a href="./Surjeet Resume.pdf" download>
            <button className="btn-secondary">Download Resume</button>
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img src={Surjeetpal} alt="Profile" />
      </div>
    </section>
  );
}

export default Hero;
