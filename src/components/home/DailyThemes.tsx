"use client";

import { motion } from "framer-motion";
import { Music, Calendar, Zap, Users, Monitor, Trophy } from "lucide-react";

const themes = [
  { day: "Day 1", title: "Bollywood Night", icon: <Music size={40} className="text-[#E50914] mb-4" />, color: "from-red-900 to-black" },
  { day: "Day 2", title: "Tech Symposium", icon: <Monitor size={40} className="text-blue-500 mb-4" />, color: "from-blue-900 to-black" },
  { day: "Day 3", title: "Sports Gala", icon: <Trophy size={40} className="text-yellow-500 mb-4" />, color: "from-yellow-900 to-black" },
  { day: "Day 4", title: "Cultural Fusion", icon: <Users size={40} className="text-purple-500 mb-4" />, color: "from-purple-900 to-black" },
  { day: "Day 5", title: "Hackathon", icon: <Zap size={40} className="text-green-500 mb-4" />, color: "from-green-900 to-black" },
  { day: "Day 6", title: "EDM Closing", icon: <Calendar size={40} className="text-[#E50914] mb-4" />, color: "from-[#E50914] to-black" },
];

export default function DailyThemes() {
  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-black mb-12 text-center">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E50914] to-red-600">6 Days,</span> 6 Themes
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {themes.map((theme, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={`relative overflow-hidden rounded-2xl glass p-8 flex flex-col items-center text-center cursor-pointer group hover:bg-gray-900 transition-colors`}
            >
              <div className={`absolute inset-0 bg-gradient-to-b ${theme.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                {theme.icon}
                <div className="text-sm font-bold text-gray-400 mb-2 uppercase tracking-widest">{theme.day}</div>
                <h3 className="text-2xl font-bold text-white group-hover:text-[#E50914] transition-colors">{theme.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
