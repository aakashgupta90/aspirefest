"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { motion } from "framer-motion"
import Link from "next/link"

export default function GalleryPreview() {
  const [images, setImages] = useState<any[]>([])

  useEffect(() => {
    supabase.from("gallery").select("*").limit(8).then(({ data }) => setImages(data || []))
  }, [])

  if (images.length === 0) return null

  return (
    <section className="py-24 space-y-12">
      <div className="flex justify-between items-end px-4">
        <div className="space-y-4">
           <h2 className="text-5xl font-black italic tracking-tighter">GALLERY / CAPTURES</h2>
           <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-xs">Frozen moments from previous years</p>
        </div>
        <Link href="/gallery" className="px-8 py-3 glass rounded-full font-black text-xs uppercase tracking-widest hover:bg-red-600 transition-colors">Visual Archive →</Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-4 overflow-hidden">
        {images.map((img, i) => (
          <motion.div 
            key={img.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className={`relative group rounded-[2rem] overflow-hidden glass aspect-square ${
               i % 3 === 0 ? 'lg:col-span-2 lg:aspect-auto' : ''
            }`}
          >
             <img src={img.image_url} alt={img.caption} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
             <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex items-end">
                <p className="text-white font-black italic uppercase tracking-tighter truncate">{img.caption}</p>
             </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
