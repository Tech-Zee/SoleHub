
import styles from "./faqhero.module.css";
import { Search } from "lucide-react";

function FaqHero() {
    return (
        <section className={styles.Herocontainer}>

            <div className={styles.heroOverlay}></div>

            <div className={styles.heroContent}>

                <span className={styles.heroEyebrow}>
                    SOLEHUB HELP CENTRE
                </span>

                <h1 className={styles.heroText}>
                    How Can We <br />
                    Help You?
                </h1>

                <p className={styles.heroDescription}>
                    Find answers to your questions about orders,
                    payments, delivery, returns and everything
                    in between. We're here to make your shopping
                    experience easier.
                </p>

                <div className={styles.heroSearch}>
                    <Search size={20} className={styles.searchIcon} />

                    <input
                        type="search"
                        placeholder="Search for a question or topic..."
                        className={styles.searchInput}
                        aria-label="Search frequently asked questions"
                    />

                    <button
                        type="button"
                        className={styles.searchButton}
                    >
                        Search
                    </button>
                </div>

                <div className={styles.popularSearches}>
                    <span>Popular searches:</span>
                    <span>Shipping</span>
                    <span>Returns</span>
                    <span>Payments</span>
                    <span>Sizing</span>
                </div>

            </div>

        </section>
    );
}

export default FaqHero;
