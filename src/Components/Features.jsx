export default function Features() {
  return (
    <section className="py-12 bg-gray-50" id="features">
      <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center text-center">
          <img src="/feature1.png" alt="" className="w-20 mb-4 rounded-full" />
          <h3 className="font-bold text-lg mb-2">Connect Instantly</h3>
          <p className="text-gray-600">
            Real-time messages and notifications for smooth collaborations.
          </p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center text-center">
          <img src="/feature2.png" alt="" className="w-20 mb-4 rounded-full" />
          <h3 className="font-bold text-lg mb-2">Organize Easily</h3>
          <p className="text-gray-600">
            Timetable, assignments, all in one beautiful dashboard.
          </p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center text-center">
          <img src="/feature3.png" alt="" className="w-20 mb-4 rounded-full" />
          <h3 className="font-bold text-lg mb-2">Engage Creatively</h3>
          <p className="text-gray-600">
            Share media, create events, and foster group activities.
          </p>
        </div>
      </div>
    </section>
  );
}
