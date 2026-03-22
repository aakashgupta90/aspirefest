"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { motion, AnimatePresence } from "framer-motion"
import { generateCertificate } from "@/lib/certificate"

export default function AdminRegistrationManager() {
  const [registrations, setRegistrations] = useState<any[]>([])
  const [events, setEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedEventId, setSelectedEventId] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [eventsRes, regsRes] = await Promise.all([
        supabase.from("events").select("id, title, category, date"),
        supabase.from("registrations").select("*").order("registered_at", { ascending: false })
      ])

      if (eventsRes.error) throw eventsRes.error
      if (regsRes.error) throw regsRes.error

      const rawRegs = regsRes.data || []
      
      // Fetch associated users
      if (rawRegs.length > 0) {
        const userIds = [...new Set(rawRegs.map(r => r.user_id))]
        const { data: users, error: userError } = await supabase
          .from("users")
          .select("id, name, email, phone, class, course")
          .in("id", userIds)
        
        if (userError) throw userError

        const joinedRegs = rawRegs.map(reg => ({
          ...reg,
          users: users?.find(u => u.id === reg.user_id),
          events: eventsRes.data?.find(e => e.id === reg.event_id)
        }))
        setRegistrations(joinedRegs)
      } else {
        setRegistrations([])
      }
      
      setEvents(eventsRes.data || [])
    } catch (err: any) {
      console.error("Fetch data error:", err.message)
    } finally {
      setLoading(false)
    }
  }

  const filteredRegistrations = registrations.filter(r => {
    const matchesEvent = selectedEventId === "All" || r.event_id === selectedEventId
    const matchesSearch = r.users?.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         r.users?.email?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesEvent && matchesSearch
  })

  const handleExportCSV = () => {
    const headers = ["Student Name", "Email", "Phone", "Event", "Category", "Date Registered"]
    const rows = filteredRegistrations.map(r => [
      r.users?.name,
      r.users?.email,
      r.users?.phone,
      r.events?.title,
      r.events?.category,
      new Date(r.registered_at).toLocaleDateString()
    ])
    
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].map(e => e.join(",")).join("\n")
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", `AspireFest_Registrations_${new Date().toISOString().slice(0, 10)}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleGenerateCertificate = async (reg: any) => {
    try {
      await generateCertificate({
        studentName: reg.users?.name || "Participant",
        eventName: reg.events?.title || "Competition",
        date: new Date(reg.events?.date).toLocaleDateString(),
        certificateId: reg.id.substring(0, 8).toUpperCase(),
      })
    } catch (err: any) {
      alert("Certificate generation failed: " + err.message)
    }
  }

  return (
    <div className="space-y-12 animate-fade-in relative z-10 h-full">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 glass p-10 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
        <div className="relative z-10 flex items-center gap-6">
           <div className="w-16 h-16 rounded-2xl bg-red-600/10 flex items-center justify-center text-4xl">📝</div>
           <div>
             <h1 className="text-4xl font-black italic tracking-tighter uppercase italic">REGISTRATIONS</h1>
             <p className="text-xs text-gray-500 font-bold uppercase tracking-widest italic tracking-wider">{registrations.length} TOTAL INDIVIDUAL ENTRIES LOGGED</p>
           </div>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={handleExportCSV}
            className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-red-600/10 active:scale-95 transition-all outline-none"
          >
            Export CSV
          </button>
          <button 
            onClick={fetchData}
            className="p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl font-black text-xs uppercase shadow-2xl shadow-red-600/10 active:scale-95 transition-all outline-none"
          >
            🔄
          </button>
        </div>
      </div>

      {/* Filter Section */}
      <div className="flex flex-col lg:flex-row gap-6 sticky top-24 z-50">
        <div className="flex-1 bg-black/50 p-2 rounded-2xl border border-white/10 glass overflow-x-auto hide-scrollbar flex gap-2">
          <button
            onClick={() => setSelectedEventId("All")}
            className={`px-8 py-3 rounded-xl text-[10px] font-black tracking-[0.2em] uppercase transition-all whitespace-nowrap italic ${
              selectedEventId === "All" ? "bg-red-600 shadow-xl shadow-red-900/20" : "hover:bg-white/5 text-gray-400"
            }`}
          >
            All Events
          </button>
          {events.map((evt) => (
            <button
              key={evt.id}
              onClick={() => setSelectedEventId(evt.id)}
              className={`px-8 py-3 rounded-xl text-[10px] font-black tracking-[0.2em] uppercase transition-all whitespace-nowrap italic ${
                selectedEventId === evt.id ? "bg-red-600 shadow-xl shadow-red-900/20" : "hover:bg-white/5 text-gray-400"
              }`}
            >
              {evt.title}
            </button>
          ))}
        </div>
        <div className="w-full lg:w-96 relative group">
           <input 
             type="text"
             placeholder="Search by Name/Email..."
             className="w-full bg-black/50 border border-white/10 px-8 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-full glass"
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
           />
        </div>
      </div>

      {/* Table Section */}
      <div className="glass rounded-[2.5rem] overflow-hidden border border-white/5 backdrop-blur-3xl min-h-[400px]">
        {loading ? (
           <div className="p-40 text-center animate-pulse text-gray-700 italic font-bold text-xl">SYNCHRONIZING SECURE REPOSITORY...</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 tabular-nums italic">
                <th className="p-8">PARTICIPANT PROFILE</th>
                <th className="p-8">EVENT IDENTIFIER</th>
                <th className="p-8">ACADEMIC DATA</th>
                <th className="p-8">REGISTRATION LOG</th>
                <th className="p-8 text-right">SYSTEM ACTION</th>
              </tr>
            </thead>
            <tbody>
              {filteredRegistrations.map((reg) => (
                <tr key={reg.id} className="border-b border-white/5 hover:bg-white/[0.02] group transition-colors">
                  <td className="p-8">
                     <div className="font-black italic text-lg uppercase tracking-tight">{reg.users?.name || "N/A"}</div>
                     <div className="text-[10px] text-gray-500 font-bold tracking-widest italic tabular-nums">{reg.users?.email}</div>
                  </td>
                  <td className="p-8">
                    <div className="space-y-1">
                      <div className="font-black italic text-sm text-red-500 underline decoration-red-900/30 underline-offset-4">{reg.events?.title || "DELETED"}</div>
                      <div className="text-[10px] text-gray-600 font-bold tracking-widest italic uppercase">{reg.events?.category || "Unknown"}</div>
                    </div>
                  </td>
                  <td className="p-8">
                    <div className="text-sm font-bold tabular-nums italic tracking-tighter">{reg.users?.course || "None"}</div>
                    <div className="text-[10px] text-red-500/50 font-black tracking-widest italic uppercase">{reg.users?.class || "N/A"}</div>
                  </td>
                  <td className="p-8">
                    <div className="text-sm font-bold tabular-nums italic text-gray-300">{new Date(reg.registered_at).toLocaleDateString()}</div>
                    <div className="text-[10px] text-gray-600 font-black tracking-widest italic">TIME: {new Date(reg.registered_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                  </td>
                  <td className="p-8 text-right">
                    <button 
                      onClick={() => handleGenerateCertificate(reg)}
                      className="px-6 py-2 glass hover:bg-red-600/20 text-red-500 border border-red-900/30 rounded-xl text-[10px] font-black uppercase tracking-widest italic transition-all active:scale-95"
                    >
                      📜 Certificate
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {!loading && filteredRegistrations.length === 0 && (
           <div className="p-40 text-center text-gray-700 italic font-bold uppercase tracking-[0.2em]">Zero entries recorded in current search scope</div>
        )}
      </div>
    </div>
  )
}
