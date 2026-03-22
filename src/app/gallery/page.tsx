"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { supabase } from "@/lib/supabase"

export default function GalleryPage() {
  const [images, setImages] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from("gallery").select("*").order("uploaded_at", { ascending: false }).then(({ data }) => {
      setImages(data || [])
      setLoading(false)
    })
  }, [])

  return (
    <div className="max-w-7xl mx-auto py-24 px-4 space-y-16">
      <div className="text-center space-y-6">
        <h1 className="text-6xl font-black italic tracking-tighter italic italic uppercase italic">THE VISUAL ARCHIVE</h1>
        <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-xs max-w-2xl mx-auto">Every second captured in its purest form. Witness the energy of ASPIREFEST through the lens.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {loading ? (
          [...Array(8)].map((_, i) => (
            <div key={i} className="glass aspect-square rounded-[2rem] animate-pulse bg-white/5"></div>
          ))
        ) : (
          images.map((img, i) => (
            <motion.div 
               key={img.id}
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.05 }}
               className="group glass rounded-[2rem] overflow-hidden aspect-square border border-white/5 hover:border-red-600/30 transition-all hover:shadow-[0_0_50px_rgba(220,38,38,0.1)] cursor-pointer"
            >
               <img src={img.image_url} alt={img.caption} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-8 flex flex-col justify-end gap-2">
                  <p className="text-white font-black italic italic tracking-tighter uppercase text-lg">{img.caption || "Aakash captures"}</p>
                  <p className="text-red-500 font-black italic text-[10px] uppercase tracking-widest">{new Date(img.uploaded_at).toLocaleDateString()} / ASPIREFEST LIVE</p>
               </div>
            </motion.div>
          ))
        )}
      </div>

      {!loading && images.length === 0 && (
        <div className="py-40 text-center glass rounded-[3rem] border border-white/5 opacity-40">
           <h2 className="text-xl font-bold italic uppercase tracking-[0.4em]">Archive is currently empty</h2>
        </div>
      )}
    </div>
  )
}
