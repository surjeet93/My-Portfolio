import React from 'react'


import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">

      <h2>Contact Me</h2>

      <div className="contact-container">

        <div className="contact-info">

          <div className="info-box">
            <FaEnvelope />
            <span>palsurjeet513@gmail.com</span>
          </div>

          <div className="info-box">
            <FaPhone />
            <span>+91 9369115635</span>
          </div>

          <div className="info-box">
            <FaMapMarkerAlt />
            <span>Noida, India</span>
          </div>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;
