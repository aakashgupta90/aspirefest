"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { motion } from "framer-motion"

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    registrations: 0,
    events: 0,
    sponsors: 0,
  })
  const [recentRegistrations, setRecentRegistrations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      setLoading(true)
      const results = await Promise.all([
        supabase.from("users").select("*", { count: 'exact', head: true }),
        supabase.from("registrations").select("*", { count: 'exact', head: true }),
        supabase.from("events").select("*", { count: 'exact', head: true }),
        supabase.from("sponsors").select("*", { count: 'exact', head: true }),
        supabase.from("registrations")
          .select("id, registered_at, user_id, event_id")
          .order("registered_at", { ascending: false })
          .limit(8)
      ])

      const recentRegs = results[4].data || []
      
      // Manual Join for Users and Events
      if (recentRegs.length > 0) {
        const userIds = [...new Set(recentRegs.map(r => r.user_id))]
        const eventIds = [...new Set(recentRegs.map(r => r.event_id))]
        
        const [{ data: fetchedUsers }, { data: fetchedEvents }] = await Promise.all([
          supabase.from("users").select("id, name, email").in("id", userIds),
          supabase.from("events").select("id, title").in("id", eventIds)
        ])
        
        const joinedRegs = recentRegs.map(reg => ({
          ...reg,
          users: fetchedUsers?.find(u => u.id === reg.user_id),
          events: fetchedEvents?.find(e => e.id === reg.event_id)
        }))
        setRecentRegistrations(joinedRegs)
      } else {
        setRecentRegistrations([])
      }

      setStats({
        users: results[0].count || 0,
        registrations: results[1].count || 0,
        events: results[2].count || 0,
        sponsors: results[3].count || 0,
      })
    } catch (err) {
      console.error("Dashboard stats error:", err)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    { label: "TOTAL USERS", value: stats.users, icon: "👤", color: "from-blue-600 to-blue-900", sub: "Registered Students" },
    { label: "REGISTRATIONS", value: stats.registrations, icon: "📝", color: "from-red-600 to-red-900", sub: "Event Enrollments" },
    { label: "LIVE EVENTS", value: stats.events, icon: "🔥", color: "from-orange-600 to-orange-900", sub: "Active Competitions" },
    { label: "SPONSORS", value: stats.sponsors, icon: "💎", color: "from-purple-600 to-purple-900", sub: "Corporate Partners" },
  ]

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-center bg-white/5 p-8 rounded-[2.5rem] border border-white/5 backdrop-blur-3xl overflow-hidden relative">
        <div className="relative z-10 space-y-2">
          <h1 className="text-4xl font-black italic tracking-tighter">GOOD MORNING / ADMIN</h1>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">ASPIREFEST / LIVE SYSTEM OVERVIEW Dashboard</p>
        </div>
        <div className="hidden sm:flex gap-4">
           <button onClick={fetchStats} className="px-6 py-2 glass hover:bg-white/10 rounded-xl font-bold flex items-center gap-2">🔄 Refresh Data</button>
           <button className="px-6 py-2 bg-red-600 rounded-xl font-bold">🚀 System Info</button>
        </div>
        {/* Glow Effects */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-600/10 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className={`glass p-8 rounded-[2rem] space-y-6 relative overflow-hidden group hover:border-white/10 transition-colors cursor-default`}
          >
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-3xl shadow-xl shadow-red-900/10 group-hover:scale-110 transition-transform duration-500`}>
              {stat.icon}
            </div>
            <div className="space-y-1">
              <div className="text-5xl font-black italic tracking-tighter">{stat.value}</div>
              <div className="text-xs font-black uppercase tracking-widest text-gray-500">{stat.label}</div>
              <div className="text-[10px] text-gray-600 italic">{stat.sub}</div>
            </div>
            {/* Background Glow */}
            <div className={`absolute -right-10 -bottom-10 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700`}></div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
        <section className="glass p-8 rounded-[2.5rem] space-y-8 relative overflow-hidden">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-black italic tracking-tight">RECENT REGISTRATIONS</h2>
            <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
          </div>
          
          <div className="space-y-4">
            {recentRegistrations.length === 0 ? (
              <div className="py-20 text-center text-gray-600 font-bold uppercase text-xs tracking-widest italic bg-black/30 rounded-3xl">No registrations tracked yet</div>
            ) : (
              recentRegistrations.map((reg, i) => (
                <div key={reg.id} className="flex items-center gap-6 p-4 hover:bg-white/5 rounded-2xl transition-colors group">
                  <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-xl font-bold bg-white/5">{i + 1}</div>
                  <div className="flex-1">
                    <div className="text-sm font-black italic">{reg.users?.name || "STUDENT NAME"}</div>
                    <div className="text-[10px] uppercase font-bold text-gray-600 tracking-widest">{reg.users?.email || "@EMAILDOMAIN"}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-black text-red-500 italic uppercase underline decoration-red-900/50 underline-offset-4">{reg.events?.title || "EVENT TITLE"}</div>
                    <div className="text-[10px] text-gray-600 italic">{new Date(reg.registered_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {new Date(reg.registered_at).toLocaleDateString()}</div>
                  </div>
                </div>
              ))
            )}
          </div>
          <button className="w-full py-4 mt-4 bg-white/5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-red-600/10 transition-colors border border-white/5">View Full Log</button>
        </section>

        {/* Placeholder for Analytics Chart or System Stats */}
        <section className="glass p-8 rounded-[2.5rem] flex flex-col justify-between relative overflow-hidden bg-gradient-to-br from-[#121212] to-black">
           <div className="space-y-2">
             <h2 className="text-2xl font-black italic tracking-tight italic uppercase">System Growth Analytics</h2>
             <p className="text-xs text-gray-600 font-bold tracking-widest italic">Live participant engagement metrics (Simulated)</p>
           </div>
           
           <div className="h-64 flex items-end gap-2 px-4 pb-4">
              {[...Array(12)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-full bg-red-600/30 rounded-t-lg transition-all hover:bg-red-600/60 relative group"
                  style={{ height: `${Math.random() * 80 + 20}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                    <span className="glass px-2 py-1 rounded text-[10px] font-black italic">Day {i + 1}: {Math.floor(Math.random() * 100)} Regs</span>
                  </div>
                </div>
              ))}
           </div>

           <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="glass p-4 rounded-2xl border border-white/5">
                <div className="text-[10px] text-gray-600 font-black uppercase tracking-widest italic mb-1">Peak Time</div>
                <div className="text-xl font-bold italic">14:00 - 18:00</div>
              </div>
              <div className="glass p-4 rounded-2xl border border-white/5">
                <div className="text-[10px] text-gray-600 font-black uppercase tracking-widest italic mb-1">Top Event</div>
                <div className="text-xl font-bold text-red-600 italic">HACK TO FUTURE</div>
              </div>
           </div>
           
           {/* Grid Pattern Overlay */}
           <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        </section>
      </div>
    </div>
  )
}
