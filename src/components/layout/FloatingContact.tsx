"use client";

import { MessageCircle, PhoneCall, X } from "lucide-react";
import { useState } from "react";

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div className="flex flex-col gap-3 mb-2 animate-in slide-in-from-bottom-5 fade-in duration-200">
          <a
            href="https://wa.me/919167029360"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 bg-green-500 text-white px-4 py-3 rounded-full shadow-lg hover:scale-105 transition-transform"
          >
            <span className="font-semibold text-sm">WhatsApp Us</span>
            <div className="bg-white/20 p-2 rounded-full">
              <MessageCircle size={20} />
            </div>
          </a>
          <a
            href="tel:+919167029360"
            className="flex items-center gap-3 bg-blue-600 text-white px-4 py-3 rounded-full shadow-lg hover:scale-105 transition-transform"
          >
            <span className="font-semibold text-sm">Call Us</span>
            <div className="bg-white/20 p-2 rounded-full">
              <PhoneCall size={20} />
            </div>
          </a>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-4 rounded-full shadow-2xl transition-all duration-300 ${
          isOpen ? "bg-gray-800 rotate-90" : "bg-[#E50914] hover:bg-[#B20710] hover:scale-110"
        } text-white`}
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </button>
    </div>
  );
}
