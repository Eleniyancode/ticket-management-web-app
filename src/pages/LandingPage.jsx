import CTA from "../pagesComponents/landingpage/CTA";
import Features from "../pagesComponents/landingpage/Features";
import Footer from "../utils/Footer";
import Header from "../pagesComponents/landingpage/Header";
import Hero from "../pagesComponents/landingpage/Hero";

export default function LandingPage() {
  return (
    <>
      <Header />
      <Hero />
      <Features />
      <CTA />
      <Footer />
    </>
  );
}
