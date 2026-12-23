
import { useNavigate } from "react-router-dom";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import styles from "./wishlist.module.css";

function Wishlist({ wishlist, toggleWishlist, addToCart, cart }) {
    const navigate = useNavigate();

    return (
        <main className={styles.wishlistPage}>

            {/* WISHLIST HEADER */}
            <section className={styles.wishlistHero}>
                <span className={styles.eyebrow}>YOUR COLLECTION</span>

                <h1>Your Wishlist</h1>

                <p>
                    All the styles you've fallen in love with,
                    gathered in one place.
                </p>

                <span className={styles.itemCount}>
                    {wishlist.length} {wishlist.length === 1 ? "ITEM" : "ITEMS"} SAVED
                </span>
            </section>

            {/* WISHLIST CONTENT */}
            <section className={styles.wishlistContent}>

                {wishlist.length === 0 ? (

                    /* EMPTY WISHLIST */
                    <div className={styles.emptyWishlist}>
                        <div className={styles.emptyIcon}>
                            <Heart size={38} strokeWidth={1.3} />
                        </div>

                        <h2>Your wishlist is waiting</h2>

                        <p>
                            You haven't saved any favourites yet.
                            Explore our collection and save the styles
                            you love.
                        </p>

                        <button
                            className={styles.shopButton}
                            onClick={() => navigate("/Shop")}
                        >
                            Explore Collection
                            <ArrowRight size={17} />
                        </button>
                    </div>

                ) : (

                    <>
                        <div className={styles.contentHeader}>
                            <div>
                                <h2>Your Saved Items</h2>
                                <p>Keep your favourite styles close.</p>
                            </div>

                            <button
                                className={styles.continueShopping}
                                onClick={() => navigate("/Shop")}
                            >
                                Continue Shopping
                                <ArrowRight size={16} />
                            </button>
                        </div>

                        <div className={styles.wishlistGrid}>

                            {wishlist.map((product) => {

                                const isInCart = cart.some(
                                    (item) => item.id === product.id
                                );

                                return (
                                    <article
                                        className={styles.productCard}
                                        key={product.id}
                                    >

                                        {/* PRODUCT IMAGE */}
                                        <div className={styles.imageWrapper}>
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                            />

                                            <button
                                                type="button"
                                                className={styles.removeButton}
                                                onClick={() => toggleWishlist(product)}
                                                aria-label={`Remove ${product.name} from wishlist`}
                                                title="Remove from wishlist"
                                            >
                                                <Trash2 size={17} />
                                            </button>

                                            <span
                                                className={`${styles.stockBadge} ${
                                                    product.inStock
                                                        ? styles.inStock
                                                        : styles.outOfStock
                                                }`}
                                            >
                                                {product.inStock
                                                    ? "In Stock"
                                                    : "Out of Stock"}
                                            </span>
                                        </div>

                                        {/* PRODUCT DETAILS */}
                                        <div className={styles.productInfo}>

                                            <div className={styles.productHeading}>
                                                <h3>{product.name}</h3>
                                                <span>${product.price}</span>
                                            </div>

                                            <p className={styles.productDescription}>
                                                {product.description}
                                            </p>

                                            <button
                                                type="button"
                                                className={styles.addToCart}
                                                disabled={!product.inStock}
                                                onClick={() => addToCart(product)}
                                            >
                                                <ShoppingBag size={17} />

                                                {!product.inStock
                                                    ? "Currently Unavailable"
                                                    : isInCart
                                                        ? "Add Another to Cart"
                                                        : "Add to Cart"}
                                            </button>

                                        </div>
                                    </article>
                                );
                            })}

                        </div>
                    </>
                )}

            </section>

        </main>
    );
}

export default Wishlist;
