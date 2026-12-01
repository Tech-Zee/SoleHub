
import styles from "./hero.module.css";
import { Link } from "react-router-dom";

function AboutHero(){
    return(
        <section className={styles.Herocontainer}>

            <div className={styles.heroOverlay}></div>

            <div className={styles.heroContent}>

                <span className={styles.heroEyebrow}>
                    WELCOME TO SOLEHUB
                </span>

                <h1 className={styles.heroText}>
                    Step Into <br />
                    Your Style.
                </h1>

                <p className={styles.heroDescription}>
                    Discover footwear that brings together
                    confidence, comfort and individuality.
                    Find your next favourite pair at SoleHub.
                </p>

                <Link to="/shop" className={styles.heroButton}>
                    Explore Collection
                </Link>

            </div>

        </section>
    );
}

export default AboutHero;
