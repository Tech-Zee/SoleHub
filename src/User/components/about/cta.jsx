
import styles from './cta.module.css';

function CTA(){
    return(
        <section className={styles.ctaContainer}>
            <div className={styles.ctaContent}>
                <h2 className={styles.ctaHeader}>
                    Stay One Step Ahead
                </h2>

                <p className={styles.ctaNote}>
                    Be the first to discover our latest arrivals, explore fresh styles and get updates from SoleHub.
                </p>

                <form className={styles.ctaInputContainer}>
                    <label htmlFor="newsletter-email" className={styles.visuallyHidden}>
                        Email address
                    </label>

                    <input
                        type="email"
                        name="email"
                        id="newsletter-email"
                        placeholder="Enter your email address"
                        className={styles.ctaInput}
                        required
                    />

                    <button type="submit" className={styles.ctaButton}>
                        Subscribe
                    </button>
                </form>

                <p className={styles.ctaNote}>
                    By subscribing, you agree to receive occasional updates from SoleHub. You can unsubscribe at any time.
                </p>
            </div>
        </section>
    );
}

export default CTA;
