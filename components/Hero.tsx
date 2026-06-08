export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0B1F3A 0%, #1a3a5c 60%, #0B1F3A 100%)" }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Orange accent shape */}
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-10"
        style={{ background: "radial-gradient(ellipse at right, #F97316 0%, transparent 70%)" }}
      />

      {/* Truck illustration — decorative */}
      <div className="absolute right-4 bottom-0 opacity-10 text-[200px] select-none hidden md:block">
        🚛
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/40 text-orange-400 text-sm font-bold px-4 py-1.5 rounded-full mb-6 uppercase tracking-widest">
            🏆 Trusted Movers — Bahawalpur
          </div>

          {/* Heading */}
          <h1 className="font-display text-white leading-none mb-6"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}>
            MOVE SMARTER,<br />
            <span className="text-orange-500">MOVE SAFE.</span>
          </h1>

          {/* Sub */}
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
            Professional packing & moving services from{" "}
            <span className="text-white font-bold">Bahawalpur</span> to anywhere
            in Pakistan. Homes, offices, vehicles — we handle it all with care.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a
              href="https://wa.me/923126222126"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all hover:scale-105 inline-flex items-center gap-2"
            >
              📱 WhatsApp Us
            </a>
            <a
              href="#services"
              className="border-2 border-white/30 hover:border-orange-500 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all hover:text-orange-400 inline-flex items-center gap-2"
            >
              Our Services →
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-14">
            {[
              { val: "500+", label: "Happy Clients" },
              { val: "100+", label: "Cities Covered" },
              { val: "5★", label: "Rated Service" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-orange-400 text-4xl">{s.val}</div>
                <div className="text-gray-400 text-sm font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
