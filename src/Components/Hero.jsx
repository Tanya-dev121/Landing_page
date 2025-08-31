export default function Hero({ onAction }) {
  return (
    <section className="text-center py-16 px-4 bg-white">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900">
        Empower Your Classroom Journey
      </h1>
      <p className="text-lg md:text-xl text-gray-600 mb-8">
        All-in-one platform for teachers, students, and parents to communicate,
        organize, and inspire effortlessly.
      </p>
      <button
        onClick={onAction}
        className="bg-indigo-600 text-white px-8 py-3 rounded-xl text-lg hover:bg-indigo-700 transition"
      >
        Start Free Trial
      </button>
    </section>
  );
}
