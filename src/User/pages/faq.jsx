import FaqHero from "../components/faq/faqhero";
import FaqCategories from "../components/faq/faq_categories";
import FaqQuestions from "../components/faq/faq_questions";
import Footer from "../components/home/footer";

function Faq(){
    return(
        <>
            <FaqHero />
            <FaqCategories />
            <FaqQuestions />
            <Footer />
        </>

    )
    
}

export default Faq;