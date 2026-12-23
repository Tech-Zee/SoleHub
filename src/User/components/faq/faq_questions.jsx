
import styles from "./faq_questions.module.css";
import { useState } from "react";

const faqQuestions = [
    // ORDERS AND PAYMENTS
    {
        id: 1,
        category: "Orders and Payments",
        question: "How do I place an order?",
        answer: "Browse our collection, select your preferred footwear and size, then add the item to your cart. Proceed to checkout and follow the instructions to complete your order."
    },
    {
        id: 2,
        category: "Orders and Payments",
        question: "What payment methods are accepted?",
        answer: "Available payment methods will be displayed during checkout. Select your preferred option from the methods provided."
    },
    {
        id: 3,
        category: "Orders and Payments",
        question: "Can I cancel or change my order?",
        answer: "If you need to change or cancel an order, contact our support team as soon as possible. Changes may not be possible once an order has been processed."
    },

    // SHIPPING AND DELIVERY
    {
        id: 4,
        category: "Shipping and Delivery",
        question: "Do you offer delivery?",
        answer: "Delivery options and availability will be displayed during checkout based on your location."
    },
    {
        id: 5,
        category: "Shipping and Delivery",
        question: "How can I track my order?",
        answer: "If tracking is available for your delivery, you will receive the relevant tracking information once your order has been dispatched."
    },
    {
        id: 6,
        category: "Shipping and Delivery",
        question: "What if my order is delayed?",
        answer: "If your order takes longer than the estimated delivery period, contact our support team with your order details for assistance."
    },

    // RETURNS AND REFUNDS
    {
        id: 7,
        category: "Returns and Refunds",
        question: "Can I return an item?",
        answer: "Please contact our support team if you need to return an item. Return eligibility and conditions will depend on the applicable return policy."
    },
    {
        id: 8,
        category: "Returns and Refunds",
        question: "How long do refunds take?",
        answer: "Refund processing times depend on the payment method and the relevant payment provider. Our support team can assist with refund enquiries."
    },
    {
        id: 9,
        category: "Returns and Refunds",
        question: "Can I exchange an item for another size?",
        answer: "Contact our support team to enquire about exchanging an item for a different size. Exchanges will depend on product availability and the applicable policy."
    },

    // PRODUCTS AND SIZING
    {
        id: 10,
        category: "Products and Sizing",
        question: "How do I choose the right shoe size?",
        answer: "Check the available size information on the product page before making your selection. If you're unsure, contact our support team for guidance."
    },
    {
        id: 11,
        category: "Products and Sizing",
        question: "Are the shoes true to size?",
        answer: "Sizing can vary between footwear styles and brands. Check individual product descriptions for any available fit guidance."
    },
    {
        id: 12,
        category: "Products and Sizing",
        question: "How do I care for my shoes?",
        answer: "Care instructions depend on the shoe material. Check the product details and follow suitable cleaning and storage recommendations."
    },

    // ACCOUNT AND WISHLIST
    {
        id: 13,
        category: "Account and Wishlist",
        question: "How do I create an account?",
        answer: "If account registration is available, select the Sign Up option and follow the registration instructions to create your account."
    },
    {
        id: 14,
        category: "Account and Wishlist",
        question: "How do I add products to my wishlist?",
        answer: "When wishlist functionality is available, you can save products using the wishlist icon displayed on product cards or product pages."
    },
    {
        id: 15,
        category: "Account and Wishlist",
        question: "Can I remove items from my wishlist?",
        answer: "You can remove saved products from your wishlist using the remove or wishlist control associated with each saved item."
    }
];

function FaqQuestions() {
    const [openQuestion, setOpenQuestion] = useState(null);

    return (
        <section className={styles.faq_questions}>

            <div className={styles.faqHeader}>
                <h2>Frequently Asked Questions</h2>
                <p>Find answers to some of our most common questions.</p>
            </div>

            <div className={styles.faqList}>

                {faqQuestions.map((faqQuestion) => {

                    const isOpen = openQuestion === faqQuestion.id;

                    return (
                        <div
                            className={styles.faqItem}
                            key={faqQuestion.id}
                        >
                            <button
                                type="button"
                                className={styles.faqQuestion}
                                onClick={() => {
                                    setOpenQuestion(
                                        isOpen ? null : faqQuestion.id
                                    );
                                }}
                                aria-expanded={isOpen}
                            >
                                <span>{faqQuestion.question}</span>
                                <span>{isOpen ? "−" : "+"}</span>
                            </button>

                            {isOpen && (
                                <p className={styles.faqAnswer}>
                                    {faqQuestion.answer}
                                </p>
                            )}

                        </div>
                    );
                })}

            </div>
        </section>
    );
}

export default FaqQuestions;
