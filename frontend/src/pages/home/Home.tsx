import Categories from "../../components/home/Categories";
import Hero from "../../components/home/Hero";
import NewsletterSection from "../../components/home/NewsletterSection";
import Partners from "../../components/home/Paterns";
import PopularProducts from "../../components/home/PopularProducts";
import QuoteCTA from "../../components/home/QuoteCTA";
import ServiceHighlights from "../../components/home/ServiceHighlights";
import WhyChooseUs from "../../components/home/WhyChooseUs";

export default function Home() {
    return (
        <>
            <Hero />
            <ServiceHighlights />
            <Categories />
            <PopularProducts />
            <WhyChooseUs />
            <Partners />
            <NewsletterSection />
            <QuoteCTA />
        </>
    );
}