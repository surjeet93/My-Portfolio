import React from 'react'


import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaArrowUp
} from "react-icons/fa";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-content">

          <h2>Surjeet Pal</h2>

          <p>
            MERN Stack Developer passionate about creating
            modern, responsive and user-friendly web applications.
          </p>

          <div className="social-icons">

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
            </a>

            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebook />
            </a>

          </div>

        </div>

        <button
          className="scroll-top"
          onClick={scrollToTop}
        >
          <FaArrowUp />
        </button>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Surjeet Pal | All Rights Reserved
        </p>
      </div>

    </footer>
  );
}

export default Footer;
