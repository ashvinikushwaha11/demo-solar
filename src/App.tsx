import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhySolar from "./components/WhySolar";
import Calculator from "./components/Calculator";
import ContactForm from "./components/ContactForm";
import CTA from "./components/CTA";
import WhatsAppButton from "./components/WhatsAppButton";
import Services from "./components/Services";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhySolar />
      <Services/>
      <Calculator />
      <ContactForm />
      <CTA />
      <WhatsAppButton />
    </>
  );
}
