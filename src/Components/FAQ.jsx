import { useState } from "react";
const data = [
  {
    q: "How do I join?",
    a: "Click on 'Start Free Trial' and fill out the details.",
  },
  {
    q: "Is it really free?",
    a: "Yes, you can start with the free plan anytime.",
  },
  { q: "Can I cancel anytime?", a: "Absolutely—your account, your choice!" },
];
export default function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section className="py-12 bg-white" id="faq">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-900">
        Frequently Asked Questions
      </h2>
      <div className="max-w-2xl mx-auto space-y-4">
        {data.map((item, idx) => (
          <div key={idx} className="border-b pb-3">
            <button
              onClick={() => setOpen(open === idx ? null : idx)}
              className="w-full text-left flex justify-between items-center text-gray-700 focus:outline-none"
            >
              <span>{item.q}</span>
              <span>{open === idx ? "–" : "+"}</span>
            </button>
            {open === idx && <div className="mt-2 text-gray-500">{item.a}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}
