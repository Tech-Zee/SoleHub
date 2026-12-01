
import styles from "./newsletter.module.css";

function NewsLetter() {
    const handleSubmit = (event) => {
        event.preventDefault();
        // Newsletter subscription will be connected later.
    };

    return (
        <section className={styles.container}>
            <div className={styles.newsBox}>

                {/* DECORATIVE ELEMENT */}
                <div className={styles.decorCircle}></div>

                {/* NEWSLETTER TEXT */}
                <div className={styles.newsText}>
                    <span className={styles.eyebrow}>
                        A LITTLE SOMETHING FOR YOU
                    </span>

                    <h2>
                        Good style.
                        <br />
                        Great updates.
                    </h2>

                    <p>
                        Join the SoleHub community and be the first
                        to discover fresh arrivals, exclusive offers
                        and footwear inspiration.
                    </p>

                    <div className={styles.newsNote}>
                        ✦ A better step starts here.
                    </div>
                </div>

                {/* NEWSLETTER FORM */}
                <form
                    className={styles.newsForm}
                    onSubmit={handleSubmit}
                >
                    <label htmlFor="newsletter-email">
                        Stay in the loop
                    </label>

                    <p className={styles.formDescription}>
                        Get the latest from SoleHub straight to your inbox.
                    </p>

                    <div className={styles.inputGroup}>
                        <input
                            type="email"
                            id="newsletter-email"
                            name="email"
                            placeholder="Enter your email address"
                            className={styles.email}
                            autoComplete="email"
                            required
                        />

                        <button
                            type="submit"
                            className={styles.newsBtn}
                        >
                            Join Now
                            <span aria-hidden="true">→</span>
                        </button>
                    </div>

                    <span className={styles.privacyNote}>
                        We respect your inbox. No unnecessary emails.
                    </span>
                </form>

            </div>
        </section>
    );
}

export default NewsLetter;
