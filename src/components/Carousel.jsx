import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function Carousel() {
  const slides = [
    {
      title: "Banking Made Simple",
      desc: "Manage your money anytime, anywhere.",
      image: "photo-1563013544-824ae1b704d3"
    },
    {
      title: "Secure Your Future",
      desc: "Smart savings for a better tomorrow.",
      image: "photo-1579621970563-ebec7560ff3e"
    },
    {
      title: "Your Dreams, Our Support",
      desc: "Explore flexible financial solutions.",
      image: "photo-1554224155-6726b3ff858f"
    }
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero">
      <img
        src={`https://images.unsplash.com/${slides[index].image}?auto=format&fit=crop&w=1600&q=85`}
        alt="Banking services"
        className="hero-img"
        key={index}
      />

      <div className="hero-content">
        <h1>{slides[index].title}</h1>
        <p>{slides[index].desc}</p>

        <Link to="/services" className="main-btn">
          Explore Services <ArrowRight />
        </Link>

        <div className="dots">
          {slides.map((slide, i) => (
            <button
              key={i}
              className={index === i ? "dot active" : "dot"}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Carousel;