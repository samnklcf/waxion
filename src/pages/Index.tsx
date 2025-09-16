import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import ContactForm from "@/components/ContactForm";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";
import Showcase from "@/components/Showcase";
import Partners from "@/components/Partners";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        
        <Showcase />
        <Features />
        <Process />
        <Pricing />
        <ContactForm />
        <Testimonials />
        <CTA />
        <Partners />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
