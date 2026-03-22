"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { motion, AnimatePresence } from "framer-motion"

export default function AdminEventManager() {
  const [events, setEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState<any>(null)

  const [formData, setFormData] = useState({
    title: "",
    category: "Tech",
    date: "",
    time: "",
    location: "",
    description: "",
    prize: "",
    image: "",
    show_on_home: false,
    event_status: "upcoming"
  })

  const [filter, setFilter] = useState("all")

  useEffect(() => {
    fetchEvents()
  }, [])

  const filteredEvents = events.filter(event => {
    if (filter === "all") return true
    if (filter === "recent") {
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      return new Date(event.created_at) > oneWeekAgo;
    }
    return event.event_status === filter
  })

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-blue-500/10 text-blue-500 border-blue-500/30'
      case 'upcoming': return 'bg-gray-500/10 text-gray-500 border-gray-500/30'
      case 'recent': return 'bg-indigo-500/10 text-indigo-500 border-indigo-500/30'
      default: return 'bg-green-500/10 text-green-500 border-green-500/30'
    }
  }

  const fetchEvents = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .order("date", { ascending: false })

      if (error) throw error
      setEvents(data || [])
    } catch (err) {
      console.error("Fetch events error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (editingEvent) {
        const { error } = await supabase
          .from("events")
          .update(formData)
          .eq("id", editingEvent.id)
        if (error) throw error
      } else {
        const { error } = await supabase
          .from("events")
          .insert([formData])
        if (error) throw error
      }

      setIsModalOpen(false)
      setEditingEvent(null)
      setFormData({
        title: "",
        category: "Tech",
        date: "",
        time: "",
        location: "",
        description: "",
        prize: "",
        image: "",
        show_on_home: false,
        event_status: "upcoming"
      })
      fetchEvents()
      alert(editingEvent ? "Event updated successfully" : "Event created successfully")
    } catch (err: any) {
      alert(err.message || "Operation failed")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this event?")) return
    try {
      const { error } = await supabase.from("events").delete().eq("id", id)
      if (error) throw error
      fetchEvents()
    } catch (err: any) {
      alert(err.message || "Delete failed")
    }
  }

  const openEditModal = (event: any) => {
    setEditingEvent(event)
    setFormData({
      title: event.title,
      category: event.category,
      date: event.date,
      time: event.time,
      location: event.location,
      description: event.description,
      prize: event.prize,
      image: event.image,
      show_on_home: event.show_on_home,
      event_status: event.event_status
    })
    setIsModalOpen(true)
  }

  return (
    <div className="space-y-12 animate-fade-in relative z-10 h-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 glass p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
        <div className="relative z-10 flex items-center gap-4 sm:gap-6">
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-red-600/10 flex items-center justify-center text-3xl sm:text-4xl">🎟️</div>
          <div>
            <h1 className="text-2xl sm:text-4xl font-black italic tracking-tighter uppercase">EVENT MANAGER</h1>
            <p className="text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-widest italic">CReD OPERATIONS: {events.length} TOTAL COMPETITIONS TRACKED</p>
          </div>
        </div>
        <button
          onClick={() => { setEditingEvent(null); setIsModalOpen(true); }}
          className="relative z-10 w-full sm:w-auto px-8 py-4 bg-red-600 hover:bg-red-700 rounded-xl sm:rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-red-600/20 active:scale-95 transition-all text-center"
        >
          Create New Event +
        </button>
        {/* Decorative Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none group-hover:opacity-[0.08] transition-opacity"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3 glass p-4 rounded-[1.5rem] border border-white/5 no-scrollbar overflow-x-auto">
        {[
          { id: 'all', name: 'All Events', icon: '🌎' },
          { id: 'recent', name: 'Recent', icon: '🕒' },
          { id: 'upcoming', name: 'Upcoming', icon: '🚀' },
          { id: 'completed', name: 'Completed', icon: '✅' },
          { id: 'cancelled', name: 'Cancelled', icon: '❌' }
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest italic flex items-center gap-2 transition-all shrink-0 ${filter === f.id
              ? "bg-red-600 text-white shadow-xl shadow-red-600/20"
              : "bg-white/5 text-gray-400 hover:bg-white/10"
              }`}
          >
            <span>{f.icon}</span> {f.name}
          </button>
        ))}
      </div>

      <div className="glass rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden border border-white/5 backdrop-blur-3xl min-h-[400px]">
        {loading && !events.length ? (
          <div className="p-20 text-center animate-pulse text-gray-700 italic font-bold uppercase tracking-widest">Scanning System Data...</div>
        ) : (
          <div className="overflow-x-auto w-full scrollbar-thin scrollbar-thumb-white/10">
            <table className="w-full text-left border-collapse min-w-[900px]">
              <thead>
                <tr className="border-b border-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 tabular-nums italic">
                  <th className="p-6 sm:p-8">Visual</th>
                  <th className="p-6 sm:p-8">Details & Category</th>
                  <th className="p-6 sm:p-8">Date & Time</th>
                  <th className="p-6 sm:p-8">Visibility</th>
                  <th className="p-6 sm:p-8 text-right">Operations</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.map((event) => (
                  <tr key={event.id} className="border-b border-white/5 hover:bg-white/[0.02] group transition-colors">
                    <td className="p-6 sm:p-8 w-40">
                      <div className="w-20 h-14 sm:w-24 sm:h-16 rounded-xl overflow-hidden glass border border-white/10 relative group">
                        <img src={event.image || "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=200"} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                      </div>
                    </td>
                    <td className="p-6 sm:p-8">
                      <div className="space-y-1">
                        <div className="font-black italic text-base sm:text-lg uppercase tracking-tight">{event.title}</div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] px-2 py-0.5 glass rounded-md text-red-500 font-bold border border-red-900/30 tracking-widest uppercase italic">{event.category}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-md font-black tracking-widest border italic uppercase ${getStatusStyle(event.event_status)}`}>
                            {event.event_status}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="p-6 sm:p-8">
                      <div className="text-sm font-bold tabular-nums italic">{new Date(event.date).toLocaleDateString()}</div>
                      <div className="text-[10px] text-gray-500 font-black tracking-widest italic">{event.time} @ {event.location}</div>
                    </td>
                    <td className="p-6 sm:p-8">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${event.show_on_home ? 'bg-green-500 animate-pulse' : 'bg-gray-700'}`}></span>
                        <span className="text-[10px] font-black tracking-widest italic uppercase tabular-nums">
                          {event.show_on_home ? 'HOME: ON' : 'HOME: OFF'}
                        </span>
                      </div>
                    </td>
                    <td className="p-6 sm:p-8 text-right">
                      <div className="flex justify-end gap-3 opacity-40 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openEditModal(event)} className="p-3 glass hover:bg-white/10 rounded-xl transition-all" title="Edit">✏️</button>
                        <button onClick={() => handleDelete(event.id)} className="p-3 glass hover:bg-red-600/20 text-red-500 border-red-900/30 rounded-xl transition-all" title="Delete">🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal / Form */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-4 sm:p-12 overflow-y-auto backdrop-blur-xl bg-black/80">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="glass w-full max-w-4xl p-6 sm:p-10 rounded-[2rem] sm:rounded-[3rem] shadow-[0_0_100px_rgba(220,38,38,0.15)] relative overflow-hidden my-auto"
            >
              <div className="flex justify-between items-center mb-6 sm:mb-10 pb-4 sm:pb-6 border-b border-white/5">
                <h2 className="text-xl sm:text-3xl font-black italic tracking-tighter uppercase">{editingEvent ? 'UPDATE EVENT' : 'CREATE EVENT'}</h2>
                <button onClick={() => setIsModalOpen(false)} className="w-8 h-8 sm:w-10 sm:h-10 glass rounded-full flex items-center justify-center hover:bg-red-600 shadow-xl transition-all">✖️</button>
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Event Title / Competition Name</label>
                  <input
                    required
                    className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16"
                    placeholder="Ex: HACK TO FUTURE"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Classification Category</label>
                  <select
                    className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16 appearance-none"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    {['Tech', 'Cultural', 'Sports', 'Gaming'].map(c => <option key={c} value={c} className="bg-black">{c}</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Competition Status</label>
                  <select
                    className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16 appearance-none"
                    value={formData.event_status}
                    onChange={(e) => setFormData({ ...formData, event_status: e.target.value })}
                  >
                    {['upcoming', 'completed', 'cancelled', 'recent'].map(s => <option key={s} value={s} className="bg-black">{s.toUpperCase()}</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Schedule Date</label>
                  <input
                    type="date"
                    required
                    className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Start Time</label>
                  <input
                    required
                    className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16"
                    placeholder="Ex: 09:00 AM"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  />
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Venue Location</label>
                  <input
                    required
                    className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16"
                    placeholder="Ex: MAIN AUDITORIUM / LAB 4"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Brief Portfolio Description</label>
                  <textarea
                    className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-3xl outline-none focus:border-red-500 transition-all font-bold italic min-h-[120px] resize-none"
                    placeholder="Describe the rules, vision and outcomes..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Visual Identity (Image URL)</label>
                  <input
                    className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16"
                    placeholder="CDN or Google Drive link"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Reward / Prize Pool</label>
                  <input
                    className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16"
                    placeholder="Ex: ₹50,000 + TROPHY"
                    value={formData.prize}
                    onChange={(e) => setFormData({ ...formData, prize: e.target.value })}
                  />
                </div>

                <div className="md:col-span-2 glass p-6 rounded-3xl flex items-center justify-between border border-white/5 hover:bg-white/5 transition-colors">
                  <div className="space-y-1">
                    <div className="text-sm font-black uppercase italic tracking-tighter tracking-widest tracking-wider">Showcase on Home Page?</div>
                    <div className="text-[10px] text-gray-600 font-bold italic">Checking this will list the event in the homepage carousel.</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, show_on_home: !formData.show_on_home })}
                    className={`w-14 h-8 rounded-full transition-all relative ${formData.show_on_home ? 'bg-red-600' : 'bg-gray-800'}`}
                  >
                    <div className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-xl transition-all ${formData.show_on_home ? 'left-7' : 'left-1'}`}></div>
                  </button>
                </div>

                <div className="md:col-span-2 pt-6">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-6 rounded-[2rem] bg-gradient-to-r from-red-600 to-red-900 shadow-2xl shadow-red-600/20 font-black text-xl italic uppercase tracking-[0.3em] active:scale-[0.98] transition-all disabled:opacity-50"
                  >
                    {loading ? 'PROCESSING SYSTEM CALL...' : editingEvent ? 'DEPLOY UPDATED EVENT' : 'LAUNCH NEW EVENT'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
