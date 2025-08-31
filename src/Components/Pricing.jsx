export default function Pricing({ onAction }) {
  return (
    <section className="py-12 bg-gray-50" id="pricing">
      <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">
        Choose Your Plan
      </h2>
      <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
        <div className="bg-white rounded-xl shadow-lg text-center p-8">
          <h3 className="font-bold text-lg">Free</h3>
          <p className="mt-3 text-3xl font-extrabold text-indigo-600">₹0</p>
          <ul className="text-left mt-4 mb-6 text-gray-600 space-y-1">
            <li>✓ Unlimited classes</li>
            <li>✓ Basic Analytics</li>
            <li>✓ Community Support</li>
          </ul>
          <button
            onClick={onAction}
            className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-indigo-700 transition"
          >
            Start Free Trial
          </button>
        </div>
        <div className="bg-indigo-600 text-white rounded-xl shadow-lg text-center p-8 transform scale-105">
          <h3 className="font-bold text-lg">Pro</h3>
          <p className="mt-3 text-3xl font-extrabold">₹299/mo</p>
          <ul className="text-left mt-4 mb-6 space-y-1">
            <li>✓ All Free features</li>
            <li>✓ Detailed Analytics</li>
            <li>✓ Priority Support</li>
            <li>✓ Custom Branding</li>
          </ul>
          <button
            onClick={onAction}
            className="bg-white text-indigo-600 px-6 py-2 rounded-xl font-semibold hover:bg-indigo-200 transition"
          >
            Start Free Trial
          </button>
        </div>
        <div className="bg-white rounded-xl shadow-lg text-center p-8">
          <h3 className="font-bold text-lg">Enterprise</h3>
          <p className="mt-3 text-3xl font-extrabold text-indigo-600">Custom</p>
          <ul className="text-left mt-4 mb-6 text-gray-600 space-y-1">
            <li>✓ Pro features</li>
            <li>✓ Dedicated Manager</li>
            <li>✓ Custom Integrations</li>
          </ul>
          <button
            onClick={onAction}
            className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-indigo-700 transition"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
