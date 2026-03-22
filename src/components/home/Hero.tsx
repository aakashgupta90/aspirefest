"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Play, Info } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image / Gradient */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60 scale-105"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1540511546927-1f4581156543?q=80&w=2000&auto=format&fit=crop')" }}
      />
      {/* Dark vignette effect like Netflix */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/40 to-[#141414]/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-black text-white mb-4 leading-tight tracking-tight drop-shadow-2xl">
              <span className="text-[#E50914]">ASPIRE</span>FEST
            </h1>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="text-2xl md:text-3xl font-bold text-gray-200 mb-6 drop-shadow-lg"
          >
            6 Days of Cultural & Tech Celebration
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl font-medium drop-shadow-md line-clamp-3"
          >
            Experience the most anticipated college fest of the year. From hackathons to cultural nights, sports tournaments to DJ nights. Witness greatness unfold.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <Link 
              href="/events" 
              className="flex items-center gap-2 bg-white text-black px-8 py-3.5 rounded font-bold text-lg hover:bg-gray-200 transition-colors shadow-xl"
            >
              <Play size={24} fill="currentColor" /> Play Events
            </Link>
            <Link 
              href="/register" 
              className="flex items-center gap-2 bg-gray-500/50 backdrop-blur-sm text-white px-8 py-3.5 rounded font-bold text-lg hover:bg-gray-500/70 transition-colors shadow-xl border border-gray-400/20"
            >
              <Info size={24} /> Register Now
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
