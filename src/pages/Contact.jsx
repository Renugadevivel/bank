import React, { useState } from "react";
import {
  Mail, Phone, MapPin
} from "lucide-react";

function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  };

  return (
    <>
      <section className="page-banner">
        <h1>Contact Us</h1>
        <p>We are happy to hear from you</p>
      </section>

      <section className="section">
        <div className="section-title">
          <span>GET IN TOUCH</span>
          <h2>Let's Talk With Our Team</h2>
        </div>

        <div className="contact-grid">
          <div className="contact-info" data-aos="fade-right">
            <div>
              <Mail />
              <h3>Email Address</h3>
              <p>support@example.com</p>
            </div>

            <div>
              <Phone />
              <h3>Phone Number</h3>
              <p>+91 7810074430</p>
            </div>

            <div>
              <MapPin />
              <h3>Our Location</h3>
              <p>Salem, Tamil Nadu, India</p>
            </div>
          </div>

          <form className="contact-form"
            onSubmit={handleSubmit} data-aos="fade-left">

            <h2>Send Us a Message</h2>

            <input type="text"
              placeholder="Your Name" required />

            <input type="email"
              placeholder="Email Address" required />

            <input type="tel"
              placeholder="Phone Number" required />

            <textarea placeholder="Your Message"
              rows="5" required />

            <button type="submit" className="main-btn">
              Send Message
            </button>

            {sent && (
              <p className="success-message">
                Demo message submitted successfully!
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}

export default Contact;