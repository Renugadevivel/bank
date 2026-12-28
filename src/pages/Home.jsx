import React from "react";
import { Link } from "react-router-dom";
import Carousel from "../components/Carousel";
import {
  Wallet, CreditCard, ShieldCheck, Smartphone,
  ArrowRight
} from "lucide-react";

function Home() {
  const services = [
    {
      icon: <Wallet />,
      title: "Savings Account",
      desc: "Save money and build your future."
    },
    {
      icon: <CreditCard />,
      title: "Credit Cards",
      desc: "Enjoy easy and secure payments."
    },
    {
      icon: <ShieldCheck />,
      title: "Secure Banking",
      desc: "Your financial security matters."
    },
    {
      icon: <Smartphone />,
      title: "Mobile Banking",
      desc: "Bank anywhere at any time."
    }
  ];

  return (
    <>
      <Carousel />

      <div className="moving-text">
        WELCOME TO TRUST BANK • SMART BANKING •
        SECURE TRANSACTIONS • BANKING MADE EASY •
      </div>

      <section className="section">
        <div className="section-title" data-aos="fade-up">
          <span>WELCOME TO TRUST BANK</span>
          <h2>Banking Made For You</h2>
          <p>Simple, safe and convenient banking solutions.</p>
        </div>

        <div className="card-grid">
          {services.map((item, index) => (
            <div className="service-card"
              data-aos="zoom-in" key={index}>
              <div className="service-icon">
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <Link to="/services">
                Learn More <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="home-about">
        <div data-aos="fade-right">
          <span>WHY CHOOSE US</span>
          <h2>Your Money, Your Future, Our Priority</h2>
          <p>
            Experience convenient digital banking with
            simple financial solutions for everyone.
          </p>
          <Link to="/about" className="main-btn">
            Discover More
          </Link>
        </div>

        <img
          data-aos="fade-left"
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
          alt="Digital banking"
        />
      </section>

      <section className="stats">
        <div data-aos="fade-up">
          <h2>24/7</h2>
          <p>Online Banking</p>
        </div>
        <div data-aos="fade-up">
          <h2>100%</h2>
          <p>Customer Focus</p>
        </div>
        <div data-aos="fade-up">
          <h2>365</h2>
          <p>Days of Support</p>
        </div>
      </section>

      <section className="home-banner">
        <h2>Start Your Banking Journey Today</h2>
        <p>Open a demo account with Trust Bank.</p>
        <Link to="/signup" className="main-btn">
          Create Account
        </Link>
      </section>
    </>
  );
}

export default Home;