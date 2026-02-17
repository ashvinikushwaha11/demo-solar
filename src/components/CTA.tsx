export default function CTA() {
  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-primary text-white py-20">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to Switch to Solar?
        </h2>

        <p className="mt-4 text-emerald-100">
          Get a free consultation & site visit today.
        </p>

        <button
          onClick={scrollToServices}
          className="mt-8 bg-accent text-black px-8 py-4 rounded-xl font-semibold text-lg hover:scale-105 transition"
        >
          Our Services
        </button>
      </div>
    </section>
  );
}
