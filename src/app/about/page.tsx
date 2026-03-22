"use client"

import { motion } from "framer-motion"

export default function AboutPage() {
  const stats = [
    { label: "PARTICIPANTS", value: "1000+", icon: "👥" },
    { label: "EVENT CATEGORIES", value: "50+", icon: "🎟️" },
    { label: "CORPORATE PARTNERS", value: "10+", icon: "💎" },
    { label: "TOTAL PRIZE POOL", value: "₹5LAC+", icon: "🏆" },
  ]

  const history = [
    { year: "2020", title: "THE GENESIS", desc: "Started as a small technical symposium for the local community." },
    { year: "2022", title: "NATIONWIDE REACH", desc: "Expanded to include students from over 50 universities across the country." },
    { year: "2024", title: "DIGITAL FRONTIER", desc: "Pioneered real-time digital engagement and e-sports championships." },
    { year: "2026", title: "THE LEGACY", desc: "Refining the legacy with ASPIREFEST 2026: More energy, more innovation." },
  ]

  return (
    <div className="max-w-7xl mx-auto py-24 px-4 space-y-32">
       <section className="text-center space-y-8 relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-12 py-3 glass rounded-full font-black text-red-600 uppercase tracking-widest text-xs border border-red-600/30"
          >
            OUR JOURNEY & STORY
          </motion.div>
          <h1 className="text-8xl font-black italic italic tracking-tighter leading-none italic italic italic italic italic italic uppercase italic">BEYOND THE <span className="text-glow-red italic">EVENT.</span></h1>
          <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-sm max-w-3xl mx-auto italic">ASPIREFEST is not just a festival; it's an emotion, a platform for innovation, and a celebration of youthful spirit since its inception.</p>
       </section>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-[3rem] text-center space-y-4 hover:border-red-600/30 transition-all border border-white/5"
            >
               <div className="text-4xl shadow-xl">{stat.icon}</div>
               <div className="text-5xl font-black italic italic tracking-tighter text-red-600 italic">{stat.value}</div>
               <div className="text-xs font-black uppercase tracking-widest text-gray-500 italic">{stat.label}</div>
            </motion.div>
          ))}
       </div>

       <section className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-8">
             <h2 className="text-5xl font-black italic tracking-tighter italic italic uppercase">OUR MISSION & VISION</h2>
             <div className="space-y-6 text-gray-400 font-medium leading-relaxed italic">
                <p>At ASPIREFEST, our primary mission is to bridge the gap between technical expertise and cultural expression. We believe that every student possesses a unique blend of creativity and logic that deserves a spotlight.</p>
                <p>We envision a future where ASPIREFEST serves as the ultimate breeding ground for the next generation of engineers, artists, and leaders.</p>
             </div>
             <button className="px-12 py-5 bg-red-600 rounded-full font-black text-xl italic tracking-[0.2em] shadow-2xl transition-all hover:scale-105 active:scale-95 italic">JOIN THE LEGACY →</button>
          </div>
          <div className="glass aspect-square rounded-[4rem] relative overflow-hidden group border border-white/5">
              <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2000" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-t from-red-600/20 via-transparent to-transparent"></div>
          </div>
       </section>

       <section className="space-y-16">
          <h2 className="text-5xl font-black italic tracking-tighter italic italic uppercase text-center">THE CHRONICLES</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
             {history.map((h, i) => (
               <div key={h.year} className="relative group p-8 glass rounded-[2rem] border border-white/5 space-y-4 hover:border-red-600/30 transition-all">
                  <span className="text-8xl font-black italic italic opacity-10 absolute -top-10 -right-4 group-hover:opacity-20 transition-opacity italic">{h.year}</span>
                  <h3 className="text-2xl font-black italic italic tracking-tighter relative z-10 italic uppercase">{h.title}</h3>
                  <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] leading-relaxed relative z-10 italic">{h.desc}</p>
               </div>
             ))}
          </div>
       </section>

       <section className="py-24 px-4 bg-white/5 rounded-[4rem] border border-white/5 text-center space-y-12 relative overflow-hidden">
          <h2 className="text-5xl font-black italic tracking-tighter italic uppercase italic italic italic italic italic uppercase italic">BEING APART OF HISTORY</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs max-w-2xl mx-auto italic">More than 10,000 alumni across the globe have walked these halls. It's your turn to make your mark on the ASPIREFEST timeline.</p>
          <div className="flex flex-wrap justify-center gap-6 pt-4">
             <a href="/register" className="px-12 py-5 bg-red-600 rounded-full font-black text-xl italic tracking-[0.2em] shadow-2xl transition-all">ENROLL NOW ⚡</a>
          </div>
       </section>
    </div>
  )
}
