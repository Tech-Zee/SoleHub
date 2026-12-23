
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    Footprints,
    Menu,
    X,
    Search,
    House,
    ShoppingCart,
    UserRoundPen,
    Heart
} from "lucide-react";

import styles from "./navbar.module.css";

function NavBar({ wishlist = [] }) {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    const navLinks = [
        { name: "Shop", path: "/shop" },
        { name: "FAQ", path: "/faq" },
        { name: "About", path: "/about" },
        { name: "Contact", path: "/contact" }
    ];

    const actionLinks = [
        { name: "Home", path: "/home", icon: House },
        { name: "Wishlist", path: "/wishlist", icon: Heart },
        { name: "Cart", path: "/cart", icon: ShoppingCart },
        { name: "Account", path: "/auth", icon: UserRoundPen }
    ];

    return (
        <>
            <header className={styles.header}>
                <div className={styles.navbarInner}>

                    {/* BRAND */}
                    <Link
                        to="/"
                        className={styles.brand}
                        onClick={closeMenu}
                    >
                        <span className={styles.brandName}>SoleHub</span>
                        <Footprints
                            size={29}
                            strokeWidth={2}
                            className={styles.brandIcon}
                        />
                    </Link>

                    {/* DESKTOP NAVIGATION */}
                    <nav className={styles.desktopNav}>
                        <div className={styles.navLinks}>
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={styles.navLink}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        <div className={styles.searchBox}>
                            <Search size={17} />
                            <input
                                type="search"
                                placeholder="Search shoes..."
                                aria-label="Search shoes"
                            />
                        </div>

                        <div className={styles.actionIcons}>
                            {actionLinks.map(({ name, path, icon: Icon }) => (
                                <Link
                                    key={name}
                                    to={path}
                                    className={`${styles.iconLink} ${
                                        name === "Wishlist" ? styles.wishlistLink : ""
                                    }`}
                                    aria-label={
                                        name === "Wishlist"
                                            ? `Wishlist, ${wishlist.length} saved items`
                                            : name
                                    }
                                    title={name}
                                    onClick={closeMenu}
                                >
                                    <Icon
                                        size={21}
                                        strokeWidth={1.8}
                                    />

                                    {name === "Wishlist" && wishlist.length > 0 && (
                                        <span className={styles.wishlistBadge}>
                                            {wishlist.length}
                                        </span>
                                    )}
                                </Link>
                            ))}
                        </div>
                    </nav>

                    {/* MOBILE MENU BUTTON */}
                    <button
                        className={styles.menuButton}
                        onClick={() => setMenuOpen(true)}
                        aria-label="Open navigation menu"
                        aria-expanded={menuOpen}
                    >
                        <Menu size={27} />
                    </button>

                </div>
            </header>

            {/* MOBILE MENU */}
            {menuOpen && (
                <div
                    className={styles.menuOverlay}
                    onClick={closeMenu}
                >
                    <div
                        className={styles.mobileMenu}
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className={styles.mobileMenuHeader}>
                            <Link
                                to="/"
                                className={styles.brand}
                                onClick={closeMenu}
                            >
                                <span className={styles.brandName}>SoleHub</span>
                                <Footprints
                                    size={27}
                                    className={styles.brandIcon}
                                />
                            </Link>

                            <button
                                className={styles.closeButton}
                                onClick={closeMenu}
                                aria-label="Close navigation menu"
                            >
                                <X size={27} />
                            </button>
                        </div>

                        <p className={styles.menuEyebrow}>
                            EXPLORE SOLEHUB
                        </p>

                        <nav className={styles.mobileNavLinks}>
                            {navLinks.map((link, index) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={styles.mobileNavLink}
                                    style={{ "--index": index }}
                                    onClick={closeMenu}
                                >
                                    {link.name}
                                    <span>↗</span>
                                </Link>
                            ))}
                        </nav>

                        <div className={styles.mobileSearch}>
                            <Search size={18} />
                            <input
                                type="search"
                                placeholder="Search shoes..."
                                aria-label="Search shoes"
                            />
                        </div>

                        <div className={styles.mobileActions}>
                            {actionLinks.map(({ name, path, icon: Icon }) => (
                                <Link
                                    key={name}
                                    to={path}
                                    className={styles.mobileAction}
                                    onClick={closeMenu}
                                >
                                    <span className={styles.mobileActionIcon}>
                                        <Icon size={21} />

                                        {name === "Wishlist" && wishlist.length > 0 && (
                                            <span className={styles.wishlistBadge}>
                                                {wishlist.length}
                                            </span>
                                        )}
                                    </span>

                                    <span>{name}</span>
                                </Link>
                            ))}
                        </div>

                        <p className={styles.menuFooter}>
                            FIND YOUR PERFECT FIT.
                        </p>
                    </div>
                </div>
            )}
        </>
    );
}

export default NavBar;
