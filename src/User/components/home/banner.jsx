
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import styles from "./banner.module.css";
import bannerImage from "../assets/banner-editorial.jpeg";

function Banner() {
    return (
        <section className={styles.banner} aria-labelledby="banner-title">

            {/* Background image */}
            <div className={styles.bannerImageWrapper}>
                <img
                    src={bannerImage}
                    alt="Chunky sneakers styled in a warm, contemporary fashion campaign"
                    className={styles.bannerImage}
                    fetchPriority="high"
                />
            </div>

            {/* Banner content */}
            <div className={styles.bannerContent}>

                <span className={styles.eyebrow}>
                    THE SOLEHUB EDIT
                </span>

                <h1 id="banner-title" className={styles.bannerTitle}>
                    Every step
                    <br />
                    tells your
                    <span> story.</span>
                </h1>

                <p className={styles.bannerDescription}>
                    Discover footwear designed to bring comfort,
                    confidence and character to every step.
                </p>

                <Link to="/Shop" className={styles.bannerButton}>
                    <span>Explore Collection</span>
                    <ArrowUpRight size={19} />
                </Link>

            </div>

            <span className={styles.bannerDecoration} aria-hidden="true">
                SOLEHUB
            </span>

        </section>
    );
}

export default Banner;
