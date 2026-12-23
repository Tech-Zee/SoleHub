
import styles from './contact_info.module.css';
import { Mail, Headset, Camera } from 'lucide-react';

function ContactInfo() {
    return (
        <section className={styles.contactContainer}>

            {/* Left: Contact information */}
            <div className={styles.contactContent}>

                <span className={styles.contactTitle}>
                    LET'S TALK.
                </span>

                <h2 className={styles.contactSubtitle}>
                    We're Here to Make Your Shopping Experience
                    as Smooth as Possible.
                </h2>

                <p className={styles.contactDescription}>
                    Whether you have a question about an order, need
                    help finding the right pair, or simply want to share
                    your feedback, we're happy to hear from you.
                </p>

                <div className={styles.contactDetails}>

                    <div className={styles.contactItem}>
                        <div className={styles.contactIcon}>
                            <Mail size={21} />
                        </div>

                        <div className={styles.contactText}>
                            <h3>Email Us</h3>
                            <a href="mailto:support@solehub.com">
                                support@solehub.com
                            </a>
                        </div>
                    </div>

                    <div className={styles.contactItem}>
                        <div className={styles.contactIcon}>
                            <Headset size={21} />
                        </div>

                        <div className={styles.contactText}>
                            <h3>Customer Support</h3>
                            <p>
                                We're here to help with your questions
                                and concerns.
                            </p>
                        </div>
                    </div>

                    <div className={styles.contactItem}>
                        <div className={styles.contactIcon}>
                            <Camera size={21} />
                        </div>

                        <div className={styles.contactText}>
                            <h3>Follow Us</h3>
                            <p>
                                Stay connected and keep up with the
                                latest styles and updates from SoleHub.
                            </p>
                        </div>
                    </div>

                </div>
            </div>

            {/* Right: Contact form */}
            <div className={styles.contactFormContainer}>

                <h2>Send Us a Message</h2>

                <p className={styles.formDescription}>
                    Have something on your mind? Drop us a message.
                </p>

                <form className={styles.contactForm}>

                    <div className={styles.formGroup}>
                        <label htmlFor="name">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Enter your full name"
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter your email address"
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="subject">Subject</label>
                        <input
                            type="text"
                            id="subject"
                            name="subject"
                            placeholder="What is your message about?"
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="message">Your Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="5"
                            placeholder="Write your message here..."
                            required
                        />
                    </div>

                    <button type="button" className={styles.submitButton}>
                        Send Message
                    </button>

                </form>
            </div>

        </section>
    );
}

export default ContactInfo;
