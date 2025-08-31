import Testimonial1 from "../assets/imgg5.jpg";
import Testimonial2 from "../assets/imgg6.jpg";

export default function Testimonials() {
  const testimonials = [
    {
      text: "This platform made coordination so simple and fun!",
      name: "Priya, Teacher",
      image: Testimonial1,
    },
    {
      text: "Assignments and feedback in one place—love it!",
      name: "Rahul, Student",
      image: Testimonial2,
    },
  ];

  return (
    <section className="py-16 bg-white" id="testimonials">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">
        What Our Users Say
      </h2>
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-10 justify-center">
        {testimonials.map(({ text, name, image }, idx) => (
          <div key={idx} className="bg-gray-50 rounded-xl p-6 shadow-lg flex-1">
            <p className="mb-6 text-gray-700">"{text}"</p>
            <div className="flex items-center gap-4">
              <img
                src={image}
                alt={name}
                className="w-12 h-12 rounded-full object-cover shadow-md"
              />
              <span className="font-semibold text-gray-900">{name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
