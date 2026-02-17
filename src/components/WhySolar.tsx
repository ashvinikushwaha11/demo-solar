const points = [
  { title: "Lower Electricity Bills", desc: "Reduce bills up to 90% with solar power" },
  { title: "Eco-Friendly Energy", desc: "Clean energy with zero pollution" },
  { title: "Government Subsidy", desc: "Up to 40% subsidy available" },
];

export default function WhySolar() {
  return (
    <section id="why" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose Solar?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {points.map((item, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
