import gallery1 from "../assets/imgg2.avif";
import gallery2 from "../assets/imgg3.avif";
import gallery3 from "../assets/imgg1.jpg";
export default function Gallery() {
  return (
    <section className="py-16 max-w-5xl mx-auto px-6" id="gallery">
      <div className="grid md:grid-cols-3 gap-10">
        {[gallery1, gallery2, gallery3].map((img, i) => (
          <div key={i} className="rounded-xl overflow-hidden shadow-lg">
            <img
              src={img}
              alt={`Gallery image ${i + 1}`}
              className="w-full h-72 object-cover rounded-xl transform transition duration-300 hover:scale-105 hover:shadow-xl"
            />
            <p className="mt-3 text-center text-gray-600">
              {i === 0
                ? "Interactive student sessions"
                : i === 1
                ? "Joyful learning moments"
                : "Group collaboration"}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
