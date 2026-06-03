import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact-section">

      <h1 className="contact-heading">Get In Touch</h1>

      <div className="contact-content">

        <p className="contact-line">
          <span>Email</span>
          <a href="mailto:yourmail@gmail.com">
            devisravanimattupalli@gmail.com
          </a>
        </p>

        <p className="contact-line">
          <span>Phone</span>
          <a href="tel:+919391406243">
            +91 9391406243
          </a>
        </p>

        <p className="contact-line">
          <span>LinkedIn</span>
          <a
            href="https://www.linkedin.com/in/mattupalli-devi-sravani-338ab1304/"
            target="_blank"
            rel="noreferrer"
          >
            linkedin.com/in/mattupalli-devi-sravani-338ab1304/
          </a>
        </p>

        <p className="contact-line">
          <span>GitHub</span>
          <a
            href="https://github.com/devisravani5C4"
            target="_blank"
            rel="noreferrer"
          >
            github.com/devisravani5C4
          </a>
        </p>

      </div>

    </section>
  );
};

export default Contact;