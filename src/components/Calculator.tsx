import { useState } from "react";

export default function Calculator() {
  const [units, setUnits] = useState(200);

  const costPerUnit = 6;
  const monthlyBill = units * costPerUnit;
  const savings = monthlyBill * 0.9;

  return (
    <section id="calculator" className="py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Solar Savings Calculator
        </h2>

        <input
          type="range"
          min="100"
          max="500"
          value={units}
          onChange={(e) => setUnits(Number(e.target.value))}
          className="w-full"
        />

        <p className="mt-4 text-lg">
          Monthly Units: <b>{units}</b>
        </p>

        <div className="mt-6 bg-gray-50 p-6 rounded-2xl shadow">
          <p>Current Bill: ₹{monthlyBill}</p>
          <p className="text-primary font-bold text-xl mt-2">
            Estimated Savings: ₹{savings}
          </p>
        </div>
      </div>
    </section>
  );
}
