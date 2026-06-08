const features = [
  { icon: "🛡️", title: "Safe & Secure", desc: "Your belongings are packed with premium materials and handled with utmost care." },
  { icon: "⚡", title: "On-Time Delivery", desc: "We respect your schedule. Punctual pickup and delivery, every time." },
  { icon: "💰", title: "Affordable Rates", desc: "Transparent pricing with no hidden charges. Get the best value for your move." },
  { icon: "📦", title: "Professional Packing", desc: "Trained packers use quality materials to protect every item, big or small." },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <p className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-3">
              Who We Are
            </p>
            <h2 className="font-display text-[#0B1F3A] mb-6"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 1 }}>
              BAHAWALPUR'S MOST TRUSTED MOVERS
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6 text-lg">
              Uzair Packers & Movers is a premier relocation company based in{" "}
              <strong>Bahawalpur, Pakistan</strong>. We specialize in safe, efficient,
              and affordable moving solutions for households, businesses, and individuals
              across the country.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Whether you're shifting to a new home across town or relocating your
              entire office to another city, our experienced team ensures a smooth,
              stress-free experience from start to finish.
            </p>
            <a
              href="#contact"
              className="bg-[#0B1F3A] hover:bg-orange-500 text-white font-bold px-7 py-3 rounded-xl transition-all inline-block"
            >
              Contact Us Today
            </a>
          </div>

          {/* Right — feature grid */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-[#FDF8F3] border border-gray-100 rounded-2xl p-5 hover:border-orange-300 hover:shadow-md transition-all group"
              >
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-[#0B1F3A] mb-1 group-hover:text-orange-500 transition-colors">
                  {f.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
