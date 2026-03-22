"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { motion, AnimatePresence } from "framer-motion"

export default function AdminSponsorManager() {
  const [sponsors, setSponsors] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingSponsor, setEditingSponsor] = useState<any>(null)
  
  const [formData, setFormData] = useState({
    name: "",
    logo_url: "",
    tier: "Platinum",
    website: ""
  })

  useEffect(() => {
    fetchSponsors()
  }, [])

  const fetchSponsors = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from("sponsors")
        .select("*")
        .order("tier", { ascending: true })

      if (error) throw error
      setSponsors(data || [])
    } catch (err) {
      console.error("Fetch sponsors error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (editingSponsor) {
        const { error } = await supabase.from("sponsors").update(formData).eq("id", editingSponsor.id)
        if (error) throw error
      } else {
        const { error } = await supabase.from("sponsors").insert([formData])
        if (error) throw error
      }
      
      setIsModalOpen(false)
      setEditingSponsor(null)
      setFormData({ name: "", logo_url: "", tier: "Platinum", website: "" })
      fetchSponsors()
      alert("Sponsor database synchronized!")
    } catch (err: any) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return
    try {
      const { error } = await supabase.from("sponsors").delete().eq("id", id)
      if (error) throw error
      fetchSponsors()
    } catch (err: any) {
      alert(err.message)
    }
  }

  return (
    <div className="space-y-12 animate-fade-in relative z-10 h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 glass p-8 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
        <div className="relative z-10 flex items-center gap-6">
           <div className="w-16 h-16 rounded-2xl bg-red-600/10 flex items-center justify-center text-4xl">🤝</div>
           <div>
             <h1 className="text-4xl font-black italic tracking-tighter italic uppercase">SPONSOR MANAGER</h1>
             <p className="text-xs text-gray-500 font-bold uppercase tracking-widest italic tracking-wider">{sponsors.length} CORPORATE PARTNERSHIPS ACTIVE</p>
           </div>
        </div>
        <button 
          onClick={() => { setEditingSponsor(null); setIsModalOpen(true); }}
          className="relative z-10 px-8 py-4 bg-red-600 hover:bg-red-700 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-red-600/20 active:scale-95 transition-all"
        >
          Partner Acquisition +
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
         {sponsors.map((spr) => (
           <motion.div 
             key={spr.id}
             layout
             className="glass p-6 rounded-[2rem] border border-white/5 space-y-4 hover:border-red-600/30 transition-all group relative overflow-hidden"
           >
              <div className="h-40 rounded-2xl overflow-hidden glass p-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-500 relative bg-white/[0.03]">
                 <img src={spr.logo_url} alt={spr.name} className="max-w-[80%] max-h-[80%] object-contain drop-shadow-2xl brightness-110" />
                 <div className="absolute top-2 right-2 flex gap-1">
                    <button onClick={() => { setEditingSponsor(spr); setFormData({ name: spr.name, logo_url: spr.logo_url, tier: spr.tier, website: spr.website }); setIsModalOpen(true); }} className="w-8 h-8 rounded-lg glass-thin bg-black/40 hover:bg-white/10 flex items-center justify-center text-xs">✏️</button>
                    <button onClick={() => handleDelete(spr.id)} className="w-8 h-8 rounded-lg glass-thin bg-black/40 hover:bg-red-600/20 flex items-center justify-center text-xs">🗑️</button>
                 </div>
              </div>
              
              <div className="text-center space-y-1">
                 <h3 className="font-black italic uppercase tracking-tighter italic text-lg">{spr.name}</h3>
                 <div className="flex items-center justify-center gap-2">
                    <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      spr.tier === 'Platinum' ? 'bg-red-600' : 
                      spr.tier === 'Gold' ? 'bg-orange-500' : 
                      spr.tier === 'Silver' ? 'bg-gray-400' : 'bg-gray-700'
                    }`}>
                      {spr.tier}
                    </span>
                 </div>
                 {spr.website && (
                   <div className="text-[10px] text-gray-600 italic font-bold truncate tracking-widest uppercase pt-2 underline decoration-red-900/40">{spr.website.replace('https://', '')}</div>
                 )}
              </div>
              
              {/* Decorative Glow */}
              <div className={`absolute -right-10 -bottom-10 w-24 h-24 rounded-full blur-2xl opacity-[0.05] ${
                 spr.tier === 'Platinum' ? 'bg-red-600' : 'bg-white'
              }`}></div>
           </motion.div>
         ))}
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12 overflow-y-auto backdrop-blur-xl bg-black/60">
             <motion.div 
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.9, opacity: 0 }}
               className="glass w-full max-w-2xl p-10 rounded-[3rem] shadow-[0_0_100px_rgba(220,38,38,0.15)]"
             >
                <div className="flex justify-between items-center mb-10 pb-6 border-b border-white/5">
                   <h2 className="text-3xl font-black italic tracking-tighter uppercase">{editingSponsor ? 'Update Partner' : 'New Strategic Partner'}</h2>
                   <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-red-600 transition-all font-bold">✖️</button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                   <div className="space-y-2">
                      <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Corporate Entity Name</label>
                      <input 
                        required
                        className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16"
                        placeholder="Ex: TECHNOVA SOLUTIONS"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                   </div>

                   <div className="space-y-2">
                      <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Classification Tier</label>
                      <select 
                        className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16 appearance-none"
                        value={formData.tier}
                        onChange={(e) => setFormData({...formData, tier: e.target.value})}
                      >
                         {['Platinum', 'Gold', 'Silver', 'Bronze'].map(tier => <option key={tier} value={tier} className="bg-black">{tier.toUpperCase()}</option>)}
                      </select>
                   </div>

                   <div className="space-y-2">
                      <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Visual Identity (Logo URL)</label>
                      <input 
                        required
                        className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16"
                        placeholder="Paste logo path link here..."
                        value={formData.logo_url}
                        onChange={(e) => setFormData({...formData, logo_url: e.target.value})}
                      />
                   </div>

                   <div className="space-y-2">
                      <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Official Website Connection</label>
                      <input 
                        className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16"
                        placeholder="Ex: https://technova.net"
                        value={formData.website}
                        onChange={(e) => setFormData({...formData, website: e.target.value})}
                      />
                   </div>

                   <button 
                     type="submit"
                     disabled={loading}
                     className="w-full py-6 rounded-[2rem] bg-gradient-to-r from-red-600 to-red-900 shadow-2xl shadow-red-600/20 font-black text-xl italic uppercase tracking-[0.3em] transition-all disabled:opacity-50"
                   >
                     {loading ? 'SYNCHRONIZING...' : editingSponsor ? 'Update Portfolio' : 'Commit New Partner'}
                   </button>
                </form>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
