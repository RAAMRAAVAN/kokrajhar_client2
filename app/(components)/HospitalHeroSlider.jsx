"use client";

import { useEffect, useState } from "react";
import "./HospitalHeroSlider.css";
import { useSelector } from "react-redux";
import { selectHospitalDetails } from "@/redux/features/hospitalDetailSlice";
import { Box } from "@mui/material";
import { removeBackslashes } from "@/lib/fetchData";
import Image from "next/image";

const slides = [
  {
    title: "A landmark of hope,",
    highlight: "bringing advanced cancer care closer to every community.",
    category: "Hospital Exterior",
    video: "/videos/hospital.mp4",
    poster: "background.jpg",
    button: "Explore Our Hospitals",
  },
  {
    title: "Modern technology",
    highlight: "empowering precision, better care and new possibilities.",
    category: "Advanced Equipment",
    video: "/videos/hospital.mp4",
    poster: "background.jpg",
    button: "Our Technology",
  },
  {
    title: "Expertise and compassion",
    highlight: "working together in the fight against cancer.",
    category: "Doctors and Specialists",
    video: "/videos/hospital.mp4",
    poster: "background.jpg",
    button: "Meet Our Doctors",
  },
  {
    title: "World-class infrastructure",
    highlight: "with a people-first approach to healthcare.",
    category: "Hospital Facilities",
    video: "/videos/hospital.mp4",
    poster: "background.jpg",
    button: "Explore Facilities",
  },
  {
    title: "Breaking geographical barriers",
    highlight: "so that quality cancer care reaches those who need it most.",
    category: "Community Outreach",
    video: "/videos/hospital.mp4",
    poster: "background.jpg",
    button: "Our Initiatives",
  },
];

export default function HospitalHeroSlider() {
  const [active, setActive] = useState(0);

  const HospitalDetails = useSelector(selectHospitalDetails);

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 7000000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[active];

  if (!HospitalDetails) return <Loader />;

  return (
    <section className="hospital-hero">
      {/* Background video */}
      <div className="hero-background" key={slide.video}>
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={slide.poster}
          className="hero-video"
        >
          <source src={slide.video} type="video/mp4" />
        </video>
      </div>

      {/* Overlay */}
      <div className="hero-overlay"></div>

      {/* Main content */}
      <div className="hero-content" key={active}>
        <Box sx={{
                    width: "100%",
                    display: "flex",
                    justifyContent:"space-between"
                  }} >


          <Box flex={1}>
            <h2 color="red">{HospitalDetails.name}</h2>
            <hr />
            <h2>{HospitalDetails.aname}</h2>
            <span className="hero-category">
              A Unit Of Assam Cancer Care Foundation
            </span>
          </Box>


          <Box sx={{
                    width: "30%",
                    display: "flex",
                    justifyContent:"flex-end"
                  }} >
            <Box>
            {HospitalDetails.logo_primary == null ? (
              <></>
            ) : (
              <Image
                src={`https://accf-api.cancercareinstituteguwahati.org/storage/${removeBackslashes(HospitalDetails.logo_primary)}`}
                alt="ACCF Logo"
                width={100}
                height={100}
                priority
                style={{
                  objectFit: "contain",
                  height: "100px",
                  weight: "100px",
                  cursor: "pointer",
                }}
                onClick={() => (window.location.href = "/")}
              />
            )}
        </Box>
        <Box>
            {HospitalDetails.logo_primary == null ? (
              <></>
            ) : (
              <Image
                src={`https://accf-api.cancercareinstituteguwahati.org/storage/${removeBackslashes(HospitalDetails.logo_secondary)}`}
                alt="ACCF Logo"
                width={100}
                height={100}
                priority
                style={{
                  objectFit: "contain",
                  width: "100px",
                  height: "100px",
                  cursor: "pointer",
                }}
                onClick={() => (window.location.href = "/")}
              />
            )}
          </Box>
          </Box>
          
        </Box>

        

        

        <h1>
          {slide.title}
          <span>{slide.highlight}</span>
        </h1>

        <button className="hero-button">
          {slide.button}
          <span> → </span>
        </button>
      </div>

      {/* Navigation arrows */}
      <button
        className="hero-arrow hero-prev"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        &#8592;
      </button>

      <button
        className="hero-arrow hero-next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        &#8594;
      </button>

      {/* Bottom thumbnails 
      <div className="hero-thumbnails">

        {slides.map((item, index) => (
          <button
            key={item.category}
            className={`hero-thumb ${
              active === index ? "active" : ""
            }`}
            onClick={() => setActive(index)}
          >
            <img src={item.poster} alt="" />

            <div className="thumb-overlay">
              <span>{item.category}</span>
            </div>
          </button>
        ))}

      </div>

      */}

      {/* Slide indicators */}
      <div className="hero-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            className={active === index ? "active" : ""}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
