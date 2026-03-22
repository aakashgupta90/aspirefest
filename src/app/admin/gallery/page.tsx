"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { motion, AnimatePresence } from "framer-motion"

export default function AdminGalleryManager() {
  const [images, setImages] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    image_url: "",
    caption: "",
  })

  useEffect(() => {
    fetchGallery()
  }, [])

  const fetchGallery = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from("gallery")
        .select("*")
        .order("uploaded_at", { ascending: false })

      if (error) throw error
      setImages(data || [])
    } catch (err) {
      console.error("Fetch gallery error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { error } = await supabase.from("gallery").insert([formData])
      if (error) throw error
      
      setIsModalOpen(false)
      setFormData({ image_url: "", caption: "" })
      fetchGallery()
      alert("Image added to gallery!")
    } catch (err: any) {
      alert(err.message || "Failed to add image")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return
    try {
      const { error } = await supabase.from("gallery").delete().eq("id", id)
      if (error) throw error
      fetchGallery()
    } catch (err: any) {
      alert(err.message || "Delete failed")
    }
  }

  return (
    <div className="space-y-12 animate-fade-in relative z-10 h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 glass p-8 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
        <div className="relative z-10 flex items-center gap-6">
           <div className="w-16 h-16 rounded-2xl bg-red-600/10 flex items-center justify-center text-4xl">🖼️</div>
           <div>
             <h1 className="text-4xl font-black italic tracking-tighter italic">GALLERY MANAGER</h1>
             <p className="text-xs text-gray-500 font-bold uppercase tracking-widest italic tracking-wider">{images.length} TOTAL VISUAL ASSETS CAPTURED</p>
           </div>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="relative z-10 px-8 py-4 bg-red-600 hover:bg-red-700 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-red-600/20"
        >
          Add Images +
        </button>
      </div>

      {loading ? (
        <div className="p-20 text-center animate-pulse text-gray-700 italic font-bold">SCANNING VISUAL REPOSITORY...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
           {images.map((img) => (
             <motion.div 
               layout
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               key={img.id}
               className="glass rounded-[2rem] overflow-hidden group relative border border-white/5 hover:border-red-600/30 transition-all shadow-xl"
             >
                <div className="aspect-square relative overflow-hidden m-4 rounded-[1.5rem]">
                   <img src={img.image_url} alt={img.caption} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button 
                        onClick={() => handleDelete(img.id)}
                        className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-xl shadow-2xl hover:scale-110 transition-transform"
                      >
                        🗑️
                      </button>
                   </div>
                </div>
                <div className="p-6 pt-0 space-y-1">
                   <p className="text-xs font-black italic tracking-tighter text-gray-400 line-clamp-1 truncate">{img.caption || "Untagged moment"}</p>
                   <p className="text-[10px] text-gray-600 font-bold uppercase tracking-[0.2em]">{new Date(img.uploaded_at).toLocaleDateString()}</p>
                </div>
             </motion.div>
           ))}
        </div>
      )}

      {!loading && images.length === 0 && (
        <div className="text-center py-40 glass rounded-[3rem] border border-white/5 bg-black/30">
           <h2 className="text-xl font-black italic uppercase tracking-widest opacity-20">No captures found</h2>
        </div>
      )}

      {/* Modal / Form */}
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
                   <h2 className="text-3xl font-black italic tracking-tighter uppercase">Add Selection</h2>
                   <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-red-600 transition-all font-bold">✖️</button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                   <div className="space-y-2">
                      <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Visual Resource Connection (URL)</label>
                      <input 
                        required
                        className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16"
                        placeholder="Paste image link here..."
                        value={formData.image_url}
                        onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                      />
                   </div>

                   <div className="space-y-2">
                      <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Short Descriptive Caption</label>
                      <input 
                        className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16"
                        placeholder="Describe the moment..."
                        value={formData.caption}
                        onChange={(e) => setFormData({...formData, caption: e.target.value})}
                      />
                   </div>

                   <button 
                     type="submit"
                     disabled={loading}
                     className="w-full py-6 rounded-[2rem] bg-gradient-to-r from-red-600 to-red-900 shadow-2xl shadow-red-600/20 font-black text-xl italic uppercase tracking-[0.3em] transition-all disabled:opacity-50"
                   >
                     {loading ? 'STORING...' : 'SYNC TO GALLERY'}
                   </button>
                </form>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
