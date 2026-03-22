"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { supabase } from "@/lib/supabase"

const tiers = ["Platinum", "Gold", "Silver", "Bronze"]

export default function SponsorsPage() {
  const [sponsors, setSponsors] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from("sponsors").select("*").then(({ data }) => {
      setSponsors(data || [])
      setLoading(false)
    })
  }, [])

  const groupedSponsors = (tier: string) => sponsors.filter(s => s.tier === tier)

  return (
    <div className="max-w-7xl mx-auto py-24 px-4 space-y-24">
      <div className="text-center space-y-6">
        <h1 className="text-6xl font-black italic tracking-tighter italic uppercase italic italic">CORPORATE PARTNERS</h1>
        <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-xs max-w-2xl mx-auto italic">Strategic alliances that empower the next generation of talent and push the boundaries of ASPIREFEST.</p>
      </div>

      <div className="space-y-32 pb-40">
        {tiers.map((tier) => {
          const tierSponsors = groupedSponsors(tier)
          if (tierSponsors.length === 0 && !loading) return null
          
          return (
            <section key={tier} className="space-y-12">
               <div className="flex items-center gap-8">
                  <h2 className={`text-4xl font-black italic tracking-tighter uppercase italic italic ${
                    tier === 'Platinum' ? 'text-red-500 underline decoration-red-900 shadow-red-900/40 text-glow-red' : 'text-gray-400'
                  }`}>
                    {tier} PARTNERS
                  </h2>
                  <div className="h-px bg-white/5 flex-1"></div>
               </div>

               <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${
                 tier === 'Platinum' ? 'lg:grid-cols-2' : ''
               }`}>
                  {loading ? (
                    [...Array(3)].map((_, i) => (
                      <div key={i} className="glass aspect-[3/1] rounded-[2rem] animate-pulse bg-white/5"></div>
                    ))
                  ) : (
                    tierSponsors.map((spr, i) => (
                      <motion.a 
                        key={spr.id}
                        href={spr.website || "#"}
                        target="_blank"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className={`glass p-8 rounded-[2.5rem] border border-white/5 hover:border-red-600/30 transition-all group overflow-hidden relative flex flex-col items-center justify-center gap-6 h-48 md:h-64 cursor-pointer`}
                      >
                         <img src={spr.logo_url} alt={spr.name} className="max-w-[80%] max-h-[60%] object-contain group-hover:scale-110 transition-transform duration-700 brightness-110 saturate-[1.2] drop-shadow-2xl" />
                         <span className="text-sm font-black italic uppercase tracking-widest text-gray-400 opacity-60 group-hover:opacity-100 transition-opacity italic">{spr.name}</span>
                         {/* Glow */}
                         <div className={`absolute -right-20 -bottom-20 w-64 h-64 rounded-full blur-3xl opacity-0 group-hover:opacity-[0.05] transition-opacity ${
                           tier === 'Platinum' ? 'bg-red-600' : 'bg-white'
                         }`}></div>
                      </motion.a>
                    ))
                  )}
               </div>
            </section>
          )
        })}
      </div>

      {!loading && sponsors.length === 0 && (
         <div className="text-center py-40 glass rounded-[3rem] opacity-40">
            <h2 className="text-xl font-bold italic uppercase tracking-widest italic tracking-wide">Seeking long-term alliances</h2>
         </div>
      )}
    </div>
  )
}
