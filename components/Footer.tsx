export default function Footer() {
  return (
    <footer className="bg-[#0B1F3A] text-gray-400 py-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">U</span>
          </div>
          <div>
            <div className="font-display text-white text-lg leading-none">UZAIR</div>
            <div className="text-orange-500 text-[10px] font-bold uppercase tracking-widest leading-none">
              Packers & Movers
            </div>
          </div>
        </div>

        <p className="text-xs text-center">
          © {new Date().getFullYear()} Uzair Packers & Movers. All rights reserved. | Bahawalpur, Pakistan
        </p>

        <div className="flex gap-4 text-sm">
          <a href="#home" className="hover:text-orange-400 transition-colors">Home</a>
          <a href="#services" className="hover:text-orange-400 transition-colors">Services</a>
          <a href="#contact" className="hover:text-orange-400 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
