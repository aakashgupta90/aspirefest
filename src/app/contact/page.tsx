"use client"

import { useState } from "react"
import { motion } from "framer-motion"

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      alert("Inquiry transmitted successfully. Our team will reach out soon.")
      setLoading(false)
      setFormData({ name: "", email: "", message: "" })
    }, 1000)
  }

  return (
    <div className="max-w-7xl mx-auto py-24 px-4 space-y-24">
       <section className="text-center space-y-8 relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-12 py-3 glass rounded-full font-black text-red-600 uppercase tracking-widest text-xs border border-red-600/30 italic"
          >
            COMMUNICATION HUB
          </motion.div>
          <h1 className="text-8xl font-black italic italic tracking-tighter leading-none italic italic italic italic uppercase italic">LET'S <span className="text-glow-red italic">CONNECT.</span></h1>
          <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-sm max-w-3xl mx-auto italic">Direct connection to the ASPIREFEST core team. For inquiries, partnerships, or support.</p>
       </section>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <section className="glass p-10 rounded-[3rem] space-y-12 shrink-0 border border-white/5 relative overflow-hidden bg-black/40">
             <div className="space-y-4">
                <h3 className="text-3xl font-black italic italic tracking-tighter italic italic uppercase">OFFICIAL CHANNELS</h3>
                <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] italic">Direct communication lines active 24/7 during fest days.</p>
             </div>

             <div className="space-y-8">
                <div className="flex items-center gap-6 group hover:translate-x-4 transition-transform duration-500">
                   <div className="w-14 h-14 bg-red-600/10 rounded-2xl flex items-center justify-center text-3xl">📞</div>
                   <div>
                      <div className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic">DIRECT HOTLINE</div>
                      <div className="text-xl font-black italic italic text-red-500 tracking-tighter italic">+91 9167029360</div>
                   </div>
                </div>
                <div className="flex items-center gap-6 group hover:translate-x-4 transition-transform duration-500">
                   <div className="w-14 h-14 bg-red-600/10 rounded-2xl flex items-center justify-center text-3xl">📧</div>
                   <div>
                      <div className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic">PARTNERSHIPS & INQUIRIES</div>
                      <div className="text-xl font-black italic italic text-red-500 tracking-tighter italic">official@aspirefest.tech</div>
                   </div>
                </div>
                <div className="flex items-center gap-6 group hover:translate-x-4 transition-transform duration-500">
                   <div className="w-14 h-14 bg-red-600/10 rounded-2xl flex items-center justify-center text-3xl">📍</div>
                   <div>
                      <div className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic">FEST HEADQUARTERS</div>
                      <div className="text-xl font-black italic italic text-red-500 tracking-tighter italic">MAIN AUDITORIUM, CAMPUS BLOCK C</div>
                   </div>
                </div>
             </div>

             <div className="flex gap-4 pt-8">
                {['TW', 'IG', 'FB', 'YT'].map(s => <div key={s} className="w-12 h-12 glass rounded-xl flex items-center justify-center text-xs font-black italic hover:bg-red-600 transition-colors shadow-2xl shadow-red-600/10">{s}</div>)}
             </div>
             {/* Background Pattern */}
             <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
          </section>

          <section className="glass p-12 rounded-[4rem] flex flex-col justify-center space-y-10 border border-red-600/10 relative overflow-hidden bg-gradient-to-br from-[#121212] to-black">
             <div className="space-y-2 relative z-10">
                <h3 className="text-4xl font-black italic tracking-tighter uppercase italic italic">TRANSMIT INQUIRY</h3>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest italic tracking-widest">Our automated logic and team will route your message instantly.</p>
             </div>

             <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="space-y-2">
                   <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Full Identity</label>
                   <input required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16" placeholder="Aakash Sharma" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Communication Email</label>
                   <input required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16" placeholder="name@domain.com" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Descriptive Details</label>
                   <textarea required value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-3xl outline-none focus:border-red-500 transition-all font-bold italic h-32 resize-none" placeholder="Message content here..." />
                </div>
                <button type="submit" disabled={loading} className="w-full py-6 rounded-[2rem] bg-red-600 font-black text-xl italic uppercase tracking-[0.3em] shadow-2xl shadow-red-600/20 active:scale-95 transition-all disabled:opacity-50">
                   {loading ? 'TRANSMITTING...' : 'SEND INQUIRY ⚡️'}
                </button>
             </form>
          </section>
       </div>
    </div>
  )
}
