import AboutHero from "../components/about/hero";
import AboutUs from "../components/about/aboutUs"
import Choose from "../components/about/choose"
import CTA from "../components/about/cta"
import Footer from "../components/home/footer";

function About(){
    return(
        <>
            <AboutHero />
            <AboutUs />
            <Choose />
            <CTA />
            <Footer />
        </>

    )
    
}

export default About;