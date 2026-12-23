import styles from "./contactHero.module.css";
import { Link } from "react-router-dom";

function ContactHero(){
    return(
        <section className={styles.Herocontainer}>

            <div className={styles.heroOverlay}></div>

            <div className={styles.heroContent}>

                <span className={styles.heroEyebrow}>
                   GET IN TOUCH
                </span>

                <h1 className={styles.heroText}>
                    We'd Love to <br />
                    Hear From You.
                </h1>

                <p className={styles.heroDescription}>
                  Have a question, need assistance, or simply want to share your thoughts? We're here to help make your SoleHub experience a smooth one.
                </p>

                <Link to="/shop" className={styles.heroButton}>
                    Explore Collection
                </Link>

            </div>

        </section>
    );
}

export default ContactHero;
