import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Import file CSS yang baru dibuat
import '../css/Home.css';

// Import gambar lokal Anda
import bgHome1 from '../assets/img/bg-home-1.jpg';
import bgHome2 from '../assets/img/bg-home-2.jpg';
import bgHome3 from '../assets/img/bg-home-3.jpg';

// Data untuk slide dengan gambar lokal - KONTEN SUDAH DIPERBARUI
const slideData = [
  {
    image: bgHome1,
    title: "Stunning Make Up Artistry",
    subtitle: "Look your absolute best on your special day.",
    buttonText: "MULAI",
    link: "/tentang#pelajari-lainnya"
  },
  {
    image: bgHome2,
    title: "Your Perfect Day, Planned",
    subtitle: "Unforgettable moments crafted with care.",
    buttonText: "MULAI",
    link: "/tentang#pelajari-lainnya"
  },
  {
    image: bgHome3,
    title: "Flawless Event Coordination",
    subtitle: "From start to finish, we handle everything.",
    buttonText: "MULAI",
    link: "/tentang#pelajari-lainnya"
  }
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideData.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slideData.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slideData.length) % slideData.length);
  };

  return (
    <>
      {/* Hero Slider */}
      <div className="hero-slider">
        {slideData.map((slide, index) => (
          <div
            key={index}
            className="slide-item"
            style={{
              backgroundImage: `url(${slide.image})`,
              opacity: index === currentSlide ? 1 : 0,
            }}
          >
            <div className="hero-content">
              <h1 className="animate-fade-in-up">
                {slide.title}
              </h1>
              <p className="animate-fade-in-up delay-300">
                {slide.subtitle}
              </p>
              <Link
                to={slide.link}
                className="hero-btn animate-fade-in-up delay-500"
              >
                {slide.buttonText}
              </Link>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="nav-button prev"
          aria-label="Previous slide"
        >
          ‹
        </button>
        
        <button
          onClick={nextSlide}
          className="nav-button next"
          aria-label="Next slide"
        >
          ›
        </button>

        {/* Pagination Dots */}
        <div className="pagination">
          {slideData.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`pagination-dot ${index === currentSlide ? 'active' : ''}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;