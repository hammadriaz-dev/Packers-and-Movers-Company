const testimonials = [
  {
    name: "Ahmad Raza",
    city: "Lahore",
    service: "House Shifting",
    rating: 5,
    text: "Uzair Packers & Movers did an outstanding job shifting our entire house from Bahawalpur to Lahore. Every item was packed with extreme care and delivered without a single scratch. Highly recommended!",
    initials: "AR",
    color: "bg-orange-500",
  },
  {
    name: "Sana Malik",
    city: "Karachi",
    service: "Office Shifting",
    rating: 5,
    text: "Professional team, very punctual. They moved our office equipment including computers and servers safely to Karachi. The wrapping and packing quality was excellent. Will use again!",
    initials: "SM",
    color: "bg-blue-600",
  },
  {
    name: "Bilal Hussain",
    city: "Islamabad",
    service: "House Shifting",
    rating: 5,
    text: "Very affordable rates and the crew was very polite. They completed the entire move in one day. I was worried about my TV and sofa set but they delivered everything perfectly. JazakAllah!",
    initials: "BH",
    color: "bg-green-600",
  },
  {
    name: "Fatima Iqbal",
    city: "Multan",
    service: "Packing Service",
    rating: 5,
    text: "I only needed packing help and they did a fantastic job. Used good quality cardboard and bubble wrap for fragile items. The team was fast and efficient. Great service at a great price.",
    initials: "FI",
    color: "bg-purple-600",
  },
  {
    name: "Usman Tariq",
    city: "Faisalabad",
    service: "Vehicle Transport",
    rating: 5,
    text: "Transported my car from Bahawalpur to Faisalabad safely. They secured it properly on the carrier and delivered on time. No damage at all. Very trustworthy service!",
    initials: "UT",
    color: "bg-red-500",
  },
  {
    name: "Zara Sheikh",
    city: "Rawalpindi",
    service: "House Shifting",
    rating: 5,
    text: "Moving is always stressful but Uzair Packers made it so easy. The guys worked quickly and carefully. They even helped reassemble our bed and cupboards at the new place. 5 stars!",
    initials: "ZS",
    color: "bg-teal-600",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-orange-400 fill-orange-400" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#0B1F3A] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-orange-400 font-bold uppercase tracking-widest text-sm mb-3">
            What Clients Say
          </p>
          <h2
            className="font-display text-white mb-4"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 1 }}
          >
            REAL REVIEWS
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            Hundreds of happy customers across Pakistan trust us with their most
            valuable belongings.
          </p>

          {/* Aggregate */}
          <div className="flex items-center justify-center gap-3 mt-5">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(i => (
                <svg key={i} className="w-5 h-5 fill-orange-400" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-white font-bold text-xl">5.0</span>
            <span className="text-gray-400 text-sm">· 500+ happy clients</span>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white/5 border border-white/10 hover:border-orange-500/50 rounded-2xl p-6 transition-all hover:bg-white/10 group"
            >
              {/* Quote mark */}
              <div className="text-orange-400 text-4xl font-serif leading-none mb-3 opacity-60">"</div>

              <p className="text-gray-300 text-sm leading-relaxed mb-5">{t.text}</p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                {/* Avatar */}
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {t.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white font-bold text-sm">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.city} · {t.service}</div>
                </div>
                <Stars count={t.rating} />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">Ready to join hundreds of satisfied customers?</p>
          <a
            href="https://wa.me/923126222126"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all hover:scale-105 inline-block"
          >
            📱 Book Your Move Today
          </a>
        </div>
      </div>
    </section>
  );
}
