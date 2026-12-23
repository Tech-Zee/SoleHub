
import styles from './faq_categories.module.css';
import { useState } from 'react';

import {
    ShoppingBag,
    Truck,
    RefreshCcw,
    Footprints,
    UserRound
} from 'lucide-react';

const categories = [
    {
        id: "Orders and Payments",
        title: "Orders & Payments",
        description: "Orders, payment methods and billing information.",
        icon: ShoppingBag
    },
    {
        id: "Shipping and Delivery",
        title: "Shipping & Delivery",
        description: "Shipping options, delivery times and tracking.",
        icon: Truck
    },
    {
        id: "Returns and Refunds",
        title: "Returns & Refunds",
        description: "Returning items, exchanges and processing refunds.",
        icon: RefreshCcw
    },
    {
        id: "Products and Sizing",
        title: "Products & Sizing",
        description: "Shoe sizes, fits and product information.",
        icon: Footprints
    },
    {
        id: "Account and Wishlist",
        title: "Account & Wishlist",
        description: "Managing your account and saved favourites.",
        icon: UserRound
    }
];

function FaqCategories() {

    const [activeCategory, setActiveCategory] = useState("All");

    return (
        <section className={styles.faq_categories}>

            <div className={styles.categoryHeader}>
                <span className={styles.categoryEyebrow}>
                    BROWSE BY TOPIC
                </span>

                <h2>Explore Help Topics</h2>

                <p>
                    Find the answers you need by exploring our frequently
                    asked questions across different topics.
                </p>
            </div>

            <button
                type="button"
                className={`${styles.allTopics} ${
                    activeCategory === "All" ? styles.activeAll : ""
                }`}
                onClick={() => setActiveCategory("All")}
            >
                All Topics
            </button>

            <div className={styles.catContainer}>

                {categories.map((category) => {

                    const Icon = category.icon;
                    const isActive = activeCategory === category.id;

                    return (
                        <button
                            type="button"
                            key={category.id}
                            className={`${styles.catBox} ${
                                isActive ? styles.active : ""
                            }`}
                            onClick={() => setActiveCategory(category.id)}
                            aria-pressed={isActive}
                        >

                            <span className={styles.catIcon}>
                                <Icon size={25} strokeWidth={1.8} />
                            </span>

                            <h3>{category.title}</h3>

                            <div className={styles.catContent}>
                                <p>{category.description}</p>
                            </div>

                            <span className={styles.catArrow}>
                                Explore topics →
                            </span>

                        </button>
                    );
                })}

            </div>
        </section>
    );
}

export default FaqCategories;
