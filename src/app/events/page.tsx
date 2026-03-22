"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { supabase } from "@/lib/supabase"
import Link from "next/link"

const categories = ["All", "Tech", "Cultural", "Sports", "Gaming"]

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .order("date", { ascending: true })

      if (error) throw error
      setEvents(data || [])
    } catch (err) {
      console.error("Fetch events error:", err)
    } finally {
      setLoading(false)
    }
  }

  const filteredEvents = events.filter((event) => {
    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         event.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 space-y-12">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-red-600 to-red-900 bg-clip-text text-transparent italic">
          EXPLORE EVENTS
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Browse through a diverse range of technical, cultural, and sporting events tailored for every passion.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center justify-between sticky top-24 z-30 glass p-6 rounded-3xl shadow-xl">
        <div className="flex bg-black/50 p-1.5 rounded-2xl border border-white/10 w-full md:w-auto overflow-x-auto hide-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-8 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                selectedCategory === cat 
                ? "bg-red-600 shadow-lg shadow-red-600/20" 
                : "hover:bg-white/5 text-gray-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-96 group">
          <input 
            type="text"
            placeholder="Search events, categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black/50 border border-white/10 px-6 py-3 rounded-2xl outline-none focus:border-red-500 transition-all font-medium group-hover:border-white/20"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="glass aspect-[3/4] rounded-3xl animate-pulse bg-white/5"></div>
          ))}
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredEvents.map((event) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative glass rounded-[2.5rem] overflow-hidden hover:scale-[1.02] transition-all flex flex-col h-full border border-white/5 hover:border-red-600/30"
              >
                <div className="relative aspect-[4/3] overflow-hidden m-4 rounded-[2rem]">
                  <img src={event.image || "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2000"} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4">
                    <span className="px-6 py-1.5 glass rounded-full text-xs font-black uppercase tracking-tighter shadow-xl bg-red-600/80">
                      {event.category}
                    </span>
                  </div>
                </div>

                <div className="p-8 pt-2 flex flex-col flex-1 space-y-4">
                  <div>
                    <h3 className="text-2xl font-black mb-2 line-clamp-1">{event.title}</h3>
                    <p className="text-gray-400 text-sm line-clamp-2 leading-relaxed h-10">{event.description}</p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex items-center gap-3 text-sm text-gray-300">
                      <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-red-500">📍</span>
                      <span className="font-semibold">{event.location}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-300">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-red-500">📅</span>
                        <span className="font-semibold">{new Date(event.date).toDateString()}</span>
                      </div>
                      <div className="px-4 py-1.5 bg-black/50 rounded-xl border border-white/5 text-red-500 font-bold text-xs">
                        {event.prize || "Exciting Prizes"}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 mt-auto">
                    <Link 
                      href={`/events/${event.id}`}
                      className="w-full py-4 bg-white/5 hover:bg-black group-hover:bg-red-600 border border-white/10 group-hover:border-red-500 rounded-2xl flex items-center justify-center font-black text-sm uppercase tracking-widest transition-all gap-2"
                    >
                      View Details
                      <svg className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      )}

      {!loading && filteredEvents.length === 0 && (
        <div className="text-center py-40 glass rounded-[3rem] space-y-6">
          <div className="text-6xl text-gray-700">🔍</div>
          <h2 className="text-3xl font-bold">No Events Found</h2>
          <p className="text-gray-500">Try changing your search or category filters.</p>
          <button 
            onClick={() => {setSelectedCategory("All"); setSearchQuery("");}}
            className="px-8 py-3 bg-red-600 rounded-full font-bold shadow-lg shadow-red-600/20"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  )
}
