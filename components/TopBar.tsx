"use client";
import { Phone, Mail } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-[#0B1F3A] text-white py-2 px-4">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm font-medium">
        <a
          href="tel:03126222126"
          className="flex items-center gap-2 hover:text-orange-400 transition-colors"
        >
          <Phone size={14} className="text-orange-400" />
          <span>0312-6222126</span>
        </a>
        <a
          href="mailto:uzairmovers@gmail.com"
          className="flex items-center gap-2 hover:text-orange-400 transition-colors"
        >
          <Mail size={14} className="text-orange-400" />
          <span>uzairmovers@gmail.com</span>
        </a>
        <span className="hidden sm:flex items-center gap-1 text-gray-400 text-xs">
          📍 Bahawalpur, Pakistan
        </span>
      </div>
    </div>
  );
}
