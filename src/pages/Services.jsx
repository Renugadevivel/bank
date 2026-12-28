import React from "react";
import {
  Wallet, CreditCard, Landmark, Smartphone,
  ShieldCheck, Headphones
} from "lucide-react";
import { Link } from "react-router-dom";

function Services() {
  const services = [
    {
      icon: <Wallet />,
      title: "Savings Account",
      desc: "Build your savings with flexible account options."
    },
    {
      icon: <CreditCard />,
      title: "Credit Cards",
      desc: "Make convenient digital payments."
    },
    {
      icon: <Landmark />,
      title: "Personal Loans",
      desc: "Explore financial support for your goals."
    },
    {
      icon: <Smartphone />,
      title: "Mobile Banking",
      desc: "Access banking services from your phone."
    },
    {
      icon: <ShieldCheck />,
      title: "Secure Payments",
      desc: "Experience safe and simple transactions."
    },
    {
      icon: <Headphones />,
      title: "Customer Support",
      desc: "Find help and answers to your questions."
    }
  ];

  return (
    <>
      <section className="page-banner">
        <h1>Our Services</h1>
        <p>Financial solutions for your future</p>
      </section>

      <section className="section">
        <div className="section-title">
          <span>WHAT WE OFFER</span>
          <h2>Explore Our Services</h2>
          <p>Discover our banking solutions.</p>
        </div>

        <div className="card-grid services-grid">
          {services.map((service, index) => (
            <div className="service-card"
              data-aos="fade-up" key={index}>
              <div className="service-icon">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <Link to="/contact">Enquire Now →</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="home-banner">
        <h2>Need Help Choosing a Service?</h2>
        <p>Our demo support team is here to help.</p>
        <Link to="/contact" className="main-btn">
          Contact Us
        </Link>
      </section>
    </>
  );
}

export default Services;