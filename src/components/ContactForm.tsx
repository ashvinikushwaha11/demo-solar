export default function ContactForm() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">
          Get Free Solar Consultation
        </h2>

        <form className="bg-white p-8 rounded-2xl shadow space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-3 rounded"
          />
          <input
            type="tel"
            placeholder="Mobile Number"
            className="w-full border p-3 rounded"
          />
          <input
            type="text"
            placeholder="City"
            className="w-full border p-3 rounded"
          />
          <button className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-emerald-700">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}
