const services = [
  {
    icon: "🏠",
    title: "House Shifting",
    desc: "Complete home relocation services — from packing every room to safe delivery at your new address, anywhere in Pakistan.",
    tags: ["Furniture", "Appliances", "Fragile Items"],
  },
  {
    icon: "🏢",
    title: "Office Shifting",
    desc: "Minimize downtime with our expert office relocation. We handle IT equipment, furniture, and documents with professionalism.",
    tags: ["Workstations", "Servers", "Documents"],
  },
  {
    icon: "🚗",
    title: "Vehicle Transport",
    desc: "Safe and secure transportation of your car, bike, or other vehicles via carrier trucks to any city in Pakistan.",
    tags: ["Cars", "Bikes", "SUVs"],
  },
  {
    icon: "📦",
    title: "Packing Services",
    desc: "Professional packing using bubble wrap, cardboard, and specialized materials to ensure zero damage during transit.",
    tags: ["Bubble Wrap", "Cartons", "Taping"],
  },
  {
    icon: "🏪",
    title: "Shop Shifting",
    desc: "Relocate your shop or showroom swiftly and safely with minimal disruption to your business operations.",
    tags: ["Display Racks", "Stock", "Equipment"],
  },
  {
    icon: "🏗️",
    title: "Industrial Moving",
    desc: "Heavy machinery, factory equipment, and warehouse goods moved safely with our specialized industrial moving team.",
    tags: ["Machinery", "Warehouse", "Factory"],
  },
  {
    icon: "❄️",
    title: "Storage Services",
    desc: "Need temporary storage during your move? We offer safe, clean, and secure storage facilities in Bahawalpur.",
    tags: ["Short-term", "Long-term", "Climate Safe"],
  },
  {
    icon: "🌍",
    title: "Nationwide Moving",
    desc: "From Bahawalpur to Karachi, Lahore, Islamabad, or any city — we deliver across all of Pakistan reliably.",
    tags: ["All Cities", "Door to Door", "GPS Tracked"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24" style={{ background: "#F3F4F6" }}>
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-3">
            What We Offer
          </p>
          <h2
            className="font-display text-[#0B1F3A] mb-4"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 1 }}
          >
            OUR SERVICES
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            From a single room to an entire factory — we've got the right solution
            for every type of move, from Bahawalpur to anywhere in Pakistan.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-orange-400 hover:shadow-xl transition-all group cursor-default"
            >
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="font-bold text-[#0B1F3A] text-lg mb-2 group-hover:text-orange-500 transition-colors">
                {s.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.desc}</p>
              <div className="flex flex-wrap gap-1">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs bg-orange-50 text-orange-600 font-semibold px-2 py-0.5 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-14 bg-[#0B1F3A] rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-white text-3xl md:text-4xl mb-2">
              READY TO MOVE?
            </h3>
            <p className="text-gray-400">
              Get a free quote today — no obligation, no hidden charges.
            </p>
          </div>
          <a
            href="https://wa.me/923126222126"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl text-lg whitespace-nowrap transition-all hover:scale-105"
          >
            📱 Get Free Quote
          </a>
        </div>
      </div>
    </section>
  );
}
