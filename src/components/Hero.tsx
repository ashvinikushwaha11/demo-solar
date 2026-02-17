import { motion } from "framer-motion";
import solarimg from "../assets/solar-panel.jpg";

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      id="home"
      className="bg-gradient-to-r from-primary to-emerald-600 text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Power Your Home with{" "}
            <span className="text-accent">Solar Energy</span>
          </h1>

          <p className="mt-6 text-lg text-emerald-100">
            Save up to 90% on electricity bills with clean, reliable solar
            solutions.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-accent text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
              Get Free Quote
            </button>
            <button onClick={scrollToContact} className="border border-white px-6 py-3 rounded-xl">
              Book Site Visit
            </button>
          </div>
        </motion.div>

        <motion.img
          src={solarimg}
          className="rounded-2xl shadow-2xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        />
      </div>
    </section>
  );
}
