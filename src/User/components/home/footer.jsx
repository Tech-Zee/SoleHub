
import React from "react";
import { Link } from "react-router-dom";
import {
    Footprints,
    Camera,
    MessageCircle,
    Music2,
    X
} from "lucide-react";

import styles from "./footer.module.css";

function Footer() {
    const quickLinks = [
        { name: "Home", path: "/" },
        { name: "Shop", path: "/shop" },
        { name: "About", path: "/about" },
        { name: "FAQ", path: "/faq" },
        { name: "Contact", path: "/contact" }
    ];

    const accountLinks = [
        { name: "My Cart", path: "/cart" },
        { name: "My Account", path: "/auth" }
    ];

    const socials = [
        {
            name: "Instagram",
            icon: Camera,
            url: "https://www.instagram.com/"
        },
        {
            name: "TikTok",
            icon: Music2,
            url: "https://www.tiktok.com/"
        },
        {
            name: "X",
            icon: X,
            url: "https://x.com/"
        },
        {
            name: "WhatsApp",
            icon: MessageCircle,
            url: "https://www.whatsapp.com/"
        }
    ];

    return (
        <footer className={styles.footer}>
            <div className={styles.footerBox}>

                {/* TOP FOOTER */}
                <div className={styles.footerTop}>

                    {/* BRAND SECTION */}
                    <div className={styles.footerIntro}>
                        <Link to="/" className={styles.logo}>
                            <Footprints
                                size={29}
                                className={styles.logoIcon}
                            />
                            <h2>SoleHub</h2>
                        </Link>

                        <p className={styles.footerParagraph}>
                            Find your stride. Express your style.
                            Discover footwear that brings together
                            everyday comfort, quality and confidence.
                        </p>

                        <span className={styles.brandTagline}>
                            YOUR STYLE. YOUR EVERY STEP.
                        </span>
                    </div>

                    {/* LINKS */}
                    <div className={styles.footerContent}>

                        <div className={styles.footerColumn}>
                            <h3>Explore</h3>

                            {quickLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={styles.link}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        <div className={styles.footerColumn}>
                            <h3>Your Account</h3>

                            {accountLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={styles.link}
                                >
                                    {link.name}
                                </Link>
                            ))}

                            <Link
                                to="/auth"
                                className={styles.link}
                            >
                                Sign In
                            </Link>
                        </div>

                        {/* SOCIALS */}
                        <div className={styles.footerColumn}>
                            <h3>Follow Along</h3>

                            <p className={styles.socialText}>
                                Stay connected and discover what's new.
                            </p>

                            <div className={styles.footerSocials}>
                                {socials.map(({ name, icon: Icon, url }) => (
                                    <a
                                        key={name}
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={name}
                                        className={styles.socialIcon}
                                    >
                                        <Icon size={19} />
                                    </a>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>

                {/* BOTTOM FOOTER */}
                <div className={styles.footerBottom}>
                    <p>
                        © {new Date().getFullYear()} SoleHub.
                        All rights reserved.
                    </p>

                    <div className={styles.legalLinks}>
                        <Link to="/privacy" className={styles.legalLink}>
                            Privacy Policy
                        </Link>

                        <span>·</span>

                        <Link to="/terms" className={styles.legalLink}>
                            Terms & Conditions
                        </Link>
                    </div>

                    <p className={styles.footerCredit}>
                        Made for every step.
                        <span> ♥ </span>
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
