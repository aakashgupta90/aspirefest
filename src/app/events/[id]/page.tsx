"use client"

import React, { useEffect, useState, use } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

export default function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [event, setEvent] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [registering, setRegistering] = useState(false)
  const [isRegistered, setIsRegistered] = useState(false)
  const [regCount, setRegCount] = useState(0)
  const router = useRouter()

  useEffect(() => {
    fetchEventDetails()
    checkRegistration()
    getRegCount()
  }, [id])

  const fetchEventDetails = async () => {
    try {
      const { data, error } = await supabase.from("events").select("*").eq("id", id).single()
      if (error) throw error
      setEvent(data)
    } catch (err) {
      console.error(err)
      router.push("/events")
    } finally {
      setLoading(false)
    }
  }

  const checkRegistration = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data } = await supabase.from("registrations").select("id").eq("event_id", id).eq("user_id", user.id).single()
    if (data) setIsRegistered(true)
  }

  const getRegCount = async () => {
    const { count } = await supabase.from("registrations").select("id", { count: 'exact', head: true }).eq("event_id", id)
    setRegCount(count || 0)
  }

  const handleRegister = async () => {
    setRegistering(true)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push("/login?redirect=" + id)
        return
      }

      // Check user profile for completeness
      const { data: profile } = await supabase.from("users").select("class, course").eq("id", user.id).single()
      if (!profile?.class || !profile?.course) {
        alert("Please complete your profile (Class & Course) before registering.")
        router.push("/profile")
        return
      }

      const { error } = await supabase.from("registrations").insert([{
        user_id: user.id,
        event_id: id,
        registered_at: new Date().toISOString()
      }])

      if (error) throw error

      // SEND EMAIL NOTIFICATION (Simulated)
      await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: user.email,
          subject: `Registration Confirmed: ${event.title}`,
          html: `<h1>Welcome to AspireFest!</h1><p>You have successfully registered for <b>${event.title}</b>. Your Entry ID is pending verification. See you on ${event.date}!</p>`
        })
      })

      setIsRegistered(true)
      getRegCount()
      alert("Registration Successful! Confirmation transmitted to your email.")
    } catch (err: any) {
      alert(err.message)
    } finally {
      setRegistering(false)
    }
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto py-24 px-4 space-y-16 animate-fade-in">
       <div className="flex items-center gap-4 text-xs font-black uppercase tracking-[0.3em] text-gray-500 mb-8 italic">
          <button onClick={() => router.push("/events")} className="hover:text-red-600 transition-colors">EVENTS</button>
          <span>/</span>
          <span className="text-white italic">{event.title}</span>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-[3rem] overflow-hidden border border-white/5 relative aspect-square lg:aspect-auto"
          >
             <Image 
               src={event.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2000"} 
               fill
               className="object-cover shadow-2xl saturate-[1.2] brightness-110" 
               alt={event.title} 
             />
             <div className="absolute top-8 left-8 flex flex-col gap-2">
                <span className="px-6 py-2 glass rounded-full text-[10px] font-black uppercase tracking-widest text-red-500 italic border border-red-600/30 shadow-2xl">{event.category}</span>
                <span className="px-6 py-2 glass rounded-full text-[10px] font-black uppercase tracking-widest text-white italic border border-white/10 shadow-2xl">{event.event_status?.toUpperCase()}</span>
             </div>
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center space-y-10"
          >
             <div className="space-y-4">
                <h1 className="text-7xl font-black italic italic tracking-tighter leading-none italic italic uppercase italic">{event.title}</h1>
                <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-sm max-w-xl italic">{event.description || "No competition details provided by the coordinator yet. Launching soon."}</p>
             </div>

             <div className="grid grid-cols-2 gap-6 relative">
                <div className="glass p-8 rounded-[2rem] border border-white/5 space-y-1 hover:border-red-600/20 transition-all">
                   <div className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic">SCHEDULE DATE</div>
                   <div className="text-2xl font-black italic italic tracking-tighter italic uppercase">{new Date(event.date).toLocaleDateString()}</div>
                   <div className="text-[10px] text-red-500 font-black italic uppercase tracking-widest">{event.time}</div>
                </div>
                <div className="glass p-8 rounded-[2rem] border border-white/5 space-y-1 hover:border-red-600/20 transition-all">
                   <div className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic">VENUE LOCATION</div>
                   <div className="text-2xl font-black italic italic tracking-tighter italic uppercase text-red-500">{event.location}</div>
                   <div className="text-[10px] text-gray-600 font-black uppercase italic tracking-widest italic tracking-wide">Main Campus Block</div>
                </div>
                <div className="glass p-8 rounded-[2rem] border border-white/5 space-y-1 hover:border-red-600/20 transition-all">
                   <div className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic">PRIZE POOL</div>
                   <div className="text-2xl font-black italic italic tracking-tighter italic uppercase text-white shadow-red-600/10 italic text-glow-red">{event.prize || "₹5000+"}</div>
                   <div className="text-[10px] text-gray-600 font-black uppercase italic tracking-widest italic tracking-wide">Excluding Trophies</div>
                </div>
                <div className="glass p-8 rounded-[2rem] border border-white/5 space-y-1 hover:border-red-600/20 transition-all">
                   <div className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic">CURRENT ENGAGEMENT</div>
                   <div className="text-2xl font-black italic italic tracking-tighter italic uppercase text-white">{regCount}</div>
                   <div className="text-[10px] text-gray-600 font-black uppercase italic tracking-widest italic tracking-wide italic">Participants Logged</div>
                </div>
             </div>

             <div className="space-y-6 pt-4">
                {event.event_status === 'completed' ? (
                   <button disabled className="w-full py-6 rounded-[2rem] glass-thin text-gray-600 font-black text-2xl italic uppercase tracking-[0.3em] italic">COMPETITION ENDED</button>
                ) : isRegistered ? (
                   <div className="space-y-4">
                      <button disabled className="w-full py-6 rounded-[2rem] border-2 border-green-500/20 bg-green-500/10 text-green-500 font-black text-2xl italic tracking-[0.3em] uppercase italic">RESERVED SECURELY ⚡️</button>
                      <p className="text-center text-[10px] text-gray-500 font-black tracking-widest uppercase italic">Participation verified for this student account</p>
                   </div>
                ) : (
                   <button 
                     onClick={handleRegister} 
                     disabled={registering}
                     className="w-full py-8 rounded-[2.5rem] bg-gradient-to-r from-red-600 to-red-900 font-black text-3xl italic tracking-[0.3em] shadow-2xl shadow-red-600/30 transition-all hover:scale-[1.02] active:scale-[0.98] uppercase italic"
                   >
                     {registering ? 'TRANSMITTING...' : 'SECURE MY SPOT →'}
                   </button>
                )}
             </div>
          </motion.div>
       </div>
    </div>
  )
}
