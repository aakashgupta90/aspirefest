"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { motion } from "framer-motion"

export default function SponsorsSlider() {
  const [sponsors, setSponsors] = useState<any[]>([])

  useEffect(() => {
    supabase.from("sponsors").select("*").then(({ data }) => setSponsors(data || []))
  }, [])

  if (sponsors.length === 0) return null

  return (
    <section className="py-24 space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-black italic tracking-tighter italic">OUR PARTNERS</h2>
        <p className="text-gray-500 font-bold uppercase tracking-[0.2em] text-[10px] tracking-widest">Powering Asia's biggest college festival</p>
      </div>

      <div className="flex overflow-hidden relative glass py-12 border-y border-white/5 bg-white/[0.01]">
         <div className="flex animate-[scroll_30s_linear_infinite] w-max gap-32 px-16 group">
            {/* Double the array for infinite scroll effect */}
            {[...sponsors, ...sponsors].map((spr, i) => (
              <div key={`${spr.id}-${i}`} className="flex flex-col items-center justify-center gap-4 group cursor-pointer grayscale hover:grayscale-0 opacity-40 hover:opacity-100 transition-all duration-500 hover:scale-110">
                 <div className="h-16 w-32 relative">
                    <img src={spr.logo_url} alt={spr.name} className="w-full h-full object-contain filter drop-shadow-2xl" />
                 </div>
                 <div className="text-[8px] font-black uppercase tracking-widest text-red-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    {spr.tier} / {spr.name}
                 </div>
              </div>
            ))}
         </div>
      </div>
      
      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
