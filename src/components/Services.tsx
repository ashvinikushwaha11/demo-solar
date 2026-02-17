import { motion } from "framer-motion";
import solarInstallation from "../assets/solar-installation.jpg";
import solarMaintenance from "../assets/solar-maintenance.jpg";
import solarConsulting from "../assets/solar-consulting.jpg";
import solarSolution from "../assets/solar-solution.jpg";

const services = [
  {
    title: "Residential Solar Installation",
    description:
      "High-quality solar panels installed for your home to save on electricity bills and reduce carbon footprint.",
    img: solarInstallation,
  },
  {
    title: "Commercial Solar Solutions",
    description:
      "Customized solar systems for businesses to lower operational costs and achieve sustainability goals.",
    img: solarSolution,
  },
  {
    title: "Solar Maintenance & Repair",
    description:
      "Regular maintenance and repair services to ensure your solar panels perform efficiently for years.",
    img: solarMaintenance,
  },
  {
    title: "Solar Consultation & Design",
    description:
      "Expert consultation to design the best solar system suited to your energy needs and budget.",
    img: solarConsulting,
  },
];

export default function Services() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-12 text-primary"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Solar Services
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <img
                src={service.img}
                alt={service.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 flex-1">{service.description}</p>
                <button
                  onClick={scrollToContact}
                  className="mt-4 bg-accent text-black px-4 py-2 rounded-lg font-semibold hover:scale-105 transition"
                >
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
