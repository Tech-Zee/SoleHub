
import styles from "./choose.module.css";
import { useEffect, useState } from "react";

import {
    Sparkles,
    Heart,
    Gem,
    ShoppingBag,
    ChevronLeft,
    ChevronRight
} from "lucide-react";

const slides = [
    {
        id: 1,
        number: "01",
        title: "Style That Speaks",
        description: "Discover footwear that complements your personality and lets your individual style shine.",
        icon: "sparkles"
    },
    {
        id: 2,
        number: "02",
        title: "Comfort in Every Step",
        description: "Enjoy footwear that feels as good as it looks, keeping you comfortable throughout your day.",
        icon: "heart"
    },
    {
        id: 3,
        number: "03",
        title: "Quality You Appreciate",
        description: "Explore thoughtfully selected designs that bring together style, quality and everyday wearability.",
        icon: "gem"
    },
    {
        id: 4,
        number: "04",
        title: "Shopping Made Simple",
        description: "Enjoy a straightforward shopping experience as you discover your next favourite pair.",
        icon: "shopping-bag"
    }
];

const icons = {
    sparkles: Sparkles,
    heart: Heart,
    gem: Gem,
    "shopping-bag": ShoppingBag
};

function Choose() {
    const [current, setCurrent] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 6000);

        return () => clearInterval(interval);
    }, []);

    const prevSlide = () => {
        setCurrent((prev) =>
            (prev - 1 + slides.length) % slides.length
        );
    };

    const nextSlide = () => {
        setCurrent((prev) =>
            (prev + 1) % slides.length
        );
    };

    return (
        <section className={styles.chooseContainer}>

            <div className={styles.chooseHeader}>
                <span className={styles.eyebrow}>THE SOLEHUB DIFFERENCE</span>
                <h2>Why Choose Us?</h2>
                <p>
                    The little things that make every step better.
                </p>
            </div>

            <div className={styles.carouselWrapper}>

                <div className={styles.slidesContainer}>
                    {slides.map((slide, index) => {
                        const Icon = icons[slide.icon];

                        return (
                            <button
                                key={slide.id}
                                className={`${styles.slide} ${
                                    current === index ? styles.active : ""
                                }`}
                                onClick={() => setCurrent(index)}
                                aria-pressed={current === index}
                            >
                                <div className={styles.slideTop}>
                                    <span className={styles.number}>
                                        {slide.number}
                                    </span>

                                    <Icon
                                        className={styles.slideIcon}
                                        size={28}
                                        strokeWidth={1.7}
                                    />
                                </div>

                                <div className={styles.slideContent}>
                                    <h3>{slide.title}</h3>
                                    <p>{slide.description}</p>
                                </div>

                                <span className={styles.slideLine}></span>
                            </button>
                        );
                    })}
                </div>

                <div className={styles.carouselControls}>

                    <div className={styles.progress}>
                        <span>
                            {String(current + 1).padStart(2, "0")}
                        </span>

                        <div className={styles.progressTrack}>
                            <div
                                className={styles.progressFill}
                                style={{
                                    width: `${((current + 1) / slides.length) * 100}%`
                                }}
                            ></div>
                        </div>

                        <span>04</span>
                    </div>

                    <div className={styles.arrowControls}>
                        <button
                            onClick={prevSlide}
                            aria-label="Previous feature"
                        >
                            <ChevronLeft size={20} />
                        </button>

                        <button
                            onClick={nextSlide}
                            aria-label="Next feature"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>

                </div>
            </div>

        </section>
    );
}

export default Choose;
