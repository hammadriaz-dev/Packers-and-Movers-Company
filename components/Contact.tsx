const info = [
  { icon: "📞", label: "Phone", value: "0312-6222126", href: "tel:03126222126" },
  { icon: "📧", label: "Email", value: "uzairmovers@gmail.com", href: "mailto:uzairmovers@gmail.com" },
  { icon: "💬", label: "WhatsApp", value: "0312-6222126", href: "https://wa.me/923126222126" },
  { icon: "📍", label: "Location", value: "Bahawalpur, Punjab, Pakistan", href: "https://maps.google.com/?q=Bahawalpur,Pakistan" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-3">
            Get In Touch
          </p>
          <h2
            className="font-display text-[#0B1F3A] mb-4"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 1 }}
          >
            CONTACT US
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            Ready to move? Have questions? Reach out via any channel — we respond fast!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div className="space-y-4">
            {info.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#FDF8F3] border border-gray-100 hover:border-orange-400 rounded-2xl p-5 transition-all group"
              >
                <div className="text-3xl">{item.icon}</div>
                <div>
                  <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                    {item.label}
                  </div>
                  <div className="font-bold text-[#0B1F3A] group-hover:text-orange-500 transition-colors">
                    {item.value}
                  </div>
                </div>
              </a>
            ))}

            {/* Hours */}
            <div className="bg-[#0B1F3A] rounded-2xl p-6 text-white mt-6">
              <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
                🕐 Working Hours
              </h4>
              <div className="space-y-1 text-gray-300 text-sm">
                <div className="flex justify-between">
                  <span>Monday – Saturday</span>
                  <span className="text-orange-400 font-semibold">8:00 AM – 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-orange-400 font-semibold">By Appointment</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Quote Form */}
          <div className="bg-[#0B1F3A] rounded-3xl p-8">
            <h3 className="font-display text-white text-3xl mb-6">GET A FREE QUOTE</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
              />
              <select
                className="w-full bg-white/10 border border-white/20 text-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
                defaultValue=""
              >
                <option value="" disabled>Select Service Type</option>
                <option className="text-black">House Shifting</option>
                <option className="text-black">Office Shifting</option>
                <option className="text-black">Vehicle Transport</option>
                <option className="text-black">Shop Shifting</option>
                <option className="text-black">Packing Only</option>
                <option className="text-black">Storage</option>
                <option className="text-black">Other</option>
              </select>
              <input
                type="text"
                placeholder="Moving From → To (e.g. Bahawalpur → Lahore)"
                className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
              />
              <textarea
                placeholder="Additional details..."
                rows={3}
                className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors resize-none"
              />
              <a
                href="https://wa.me/923126222126"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-center py-4 rounded-xl text-lg transition-all hover:scale-[1.02]"
              >
                📱 Send via WhatsApp
              </a>
              <p className="text-center text-gray-400 text-xs">
                Or call us directly at{" "}
                <a href="tel:03126222126" className="text-orange-400 font-semibold">
                  0312-6222126
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
