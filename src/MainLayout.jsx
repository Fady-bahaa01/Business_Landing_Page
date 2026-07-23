import Contact from "./Components/Contact";
import Counter from "./Components/Counter";
import FAQ from "./Components/FAQ";
import Header from "./Components/Header";
import HeroPage from "./Components/HeroPage";
import Pricing from "./Components/Pricing";
import Services from "./Components/Services";
import StepsCard from "./Components/StepsCard";
import StepSection from "./Components/StepSection";
import Testimonial from "./Components/Testimonial";
import WhyWeAreBest from "./Components/WhyWeAreBest";
import Footer from "./Footer";

export default function MainLayout() {
  return (
    <div className="w-full  bg-white">
      <Header />
      <main>
        <HeroPage />
        <Counter />
        <WhyWeAreBest />
        <Services />
        <Pricing />
        <StepSection />
        <StepsCard />
        <Testimonial />
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
