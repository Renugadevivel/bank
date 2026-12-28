import React from "react";
import { ShieldCheck, Target, Eye } from "lucide-react";

function About() {
  return (
    <>
      <section className="page-banner">
        <h1>About Our Bank</h1>
        <p>Know more about Trust Bank</p>
      </section>

      <section className="about-section">
        <div data-aos="fade-right">
          <span className="tag">OUR HISTORY</span>
          <h2>Building Trust Through Better Banking</h2>
          <p>
            Trust Bank is a sample digital banking brand
            created to demonstrate a modern banking website.
            Our aim is to make banking easy and convenient.
          </p>
          <p>
            We focus on digital services, customer support
            and secure financial experiences.
          </p>
        </div>

        <img
          data-aos="fade-left"
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900"
          alt="Modern bank building"
        />
      </section>

      <section className="section">
        <div className="section-title">
          <span>OUR PURPOSE</span>
          <h2>Mission, Vision & Values</h2>
        </div>

        <div className="card-grid">
          <div className="service-card" data-aos="fade-up">
            <Target className="large-icon" />
            <h3>Our Mission</h3>
            <p>Make banking accessible, simple and convenient.</p>
          </div>

          <div className="service-card" data-aos="fade-up">
            <Eye className="large-icon" />
            <h3>Our Vision</h3>
            <p>Create a smarter digital banking experience.</p>
          </div>

          <div className="service-card" data-aos="fade-up">
            <ShieldCheck className="large-icon" />
            <h3>Our Values</h3>
            <p>Trust, transparency and customer satisfaction.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;