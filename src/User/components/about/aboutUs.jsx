
import styles from "./about.module.css";
import Hero4 from "../assets/hero4.jpg";
import Hero6 from "../assets/hero6.jpg";
import { useEffect, useRef, useState } from "react";

function About() {
    const aboutRef = useRef(null);
    const storyRef = useRef(null);

    const [aboutActive, setAboutActive] = useState(false);
    const [storyActive, setStoryActive] = useState(false);

    useEffect(() => {
        const sections = [
            { ref: aboutRef, activate: setAboutActive },
            { ref: storyRef, activate: setStoryActive }
        ];

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const section = sections.find(
                            (item) => item.ref.current === entry.target
                        );

                        section?.activate(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        sections.forEach(({ ref }) => {
            if (ref.current) observer.observe(ref.current);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <main className={styles.aboutContainer}>

            {/* ABOUT US */}
            <section
                ref={aboutRef}
                className={`${styles.aboutContent} ${
                    aboutActive ? styles.active : ""
                }`}
            >
                <div className={styles.aboutText}>
                    <h1>About Us</h1>

                    <div className={styles.aboutDescription}>
                        At SoleHub, we believe that the right pair of shoes
                        does more than complete an outfit — it gives you the
                        confidence to take on every step.

                        We bring together style, comfort and quality to make
                        finding your next favourite pair an enjoyable
                        experience. Whether you're dressing for a casual day
                        out, a special occasion or simply looking to refresh
                        your everyday wardrobe, we're here to help you find
                        footwear that feels as good as it looks.

                        Because every step deserves a little confidence.
                    </div>
                </div>

                <div className={styles.aboutImage}>
                    <img
                        src={Hero4}
                        alt="SoleHub footwear collection"
                        className={styles.image}
                    />
                </div>
            </section>

            {/* OUR STORY */}
            <section
                ref={storyRef}
                className={`${styles.storyContent} ${
                    storyActive ? styles.active : ""
                }`}
            >
                <div className={styles.aboutImage}>
                    <img
                        src={Hero6}
                        alt="The story behind SoleHub"
                        className={styles.image}
                    />
                </div>

                <div className={styles.storyText}>
                    <h1>Our Story</h1>

                    <div className={styles.storyDescription}>
                        SoleHub was created from a simple idea: finding
                        great footwear should be exciting, effortless and
                        accessible.

                        We wanted to create a space where personal style
                        meets everyday comfort — a place where everyone
                        can discover footwear that suits their taste,
                        lifestyle and individuality.

                        What began as a love for great shoes grew into
                        a vision for something more: a footwear destination
                        built around self-expression, confidence and the
                        little details that make every step special.

                        And this is only the beginning of our journey.
                    </div>
                </div>
            </section>

        </main>
    );
}

export default About;
