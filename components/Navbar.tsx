"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">U</span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-[#0B1F3A] text-xl tracking-wide leading-none">
              UZAIR
            </div>
            <div className="text-xs text-orange-500 font-bold uppercase tracking-widest leading-none">
              Packers & Movers
            </div>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[#0B1F3A] font-semibold hover:text-orange-500 transition-colors text-sm uppercase tracking-wider"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-5 py-2 rounded-lg text-sm transition-colors"
          >
            Get Quote
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-[#0B1F3A]"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-4 pb-4 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[#0B1F3A] font-semibold py-2 border-b border-gray-100 hover:text-orange-500"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-orange-500 text-white font-bold text-center py-2 rounded-lg mt-1"
            onClick={() => setOpen(false)}
          >
            Get Free Quote
          </a>
        </div>
      )}
    </nav>
  );
}
