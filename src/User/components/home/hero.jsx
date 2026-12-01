import React, { useEffect, useState } from "react";
import styles from "./hero.module.css";
import run from "../assets/hero2.jpg";
import run2 from "../assets/hero1.jpg";
import run3 from "../assets/hero3.jpg";

const slides = [
  {
    image: run,
    title: "Step Into Confidence.",
    text: "Discover footwear that brings together comfort, quality and effortless style.",
    alt: "Featured footwear lifestyle campaign",
    eyebrow: "FIND YOUR PERFECT FIT",
    position: "center",
  },
  {
    image: run2,
    title: "New Season. New Moves.",
    text: "Explore fresh arrivals designed to keep you moving in style.",
    alt: "New season footwear collection",
    eyebrow: "FRESH ARRIVALS",
    position: "center",
  },
  {
    image: run3,
    title: "Make Every Step Count.",
    text: "From everyday essentials to standout styles, find your next favourite pair.",
    alt: "SoleHub footwear lifestyle collection",
    eyebrow: "YOUR STYLE, YOUR WAY",
    position: "center",
  },
];

function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className={styles.carouselContainer}
      aria-label="Featured footwear"
    >
      {slides.map((slide, index) => (
        <div
          key={slide.title}
          className={`${styles.hero} ${
            index === current ? styles.active : ""
          }`}
          aria-hidden={index !== current}
        >
          <div className={styles.textSection}>
            <span className={styles.eyebrow}>
              {slide.eyebrow}
            </span>

            <h1>{slide.title}</h1>

            <p>{slide.text}</p>

            <a
              href="/shop"
              className={styles.shopButton}
              tabIndex={index === current ? 0 : -1}
            >
              Shop Now
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className={styles.imageSection}>
            <div className={styles.imageFrame}>
              <img
                src={slide.image}
                alt={slide.alt}
                loading={index === 0 ? "eager" : "lazy"}
                style={{ objectPosition: slide.position }}
              />
            </div>
          </div>
        </div>
      ))}

      <div className={styles.carouselIndicators}>
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            className={`${styles.indicator} ${
              current === index ? styles.indicatorActive : ""
            }`}
            onClick={() => setCurrent(index)}
            aria-label={`Show slide ${index + 1}`}
            aria-current={current === index ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
}

export default Hero;
