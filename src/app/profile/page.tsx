"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { motion, AnimatePresence } from "framer-motion"
import { generateCertificate } from "@/lib/certificate"

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null)
  const [registrations, setRegistrations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    class: "",
    course: "",
    profile_photo: ""
  })

  const [availableEvents, setAvailableEvents] = useState<any[]>([])

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      setLoading(true)
      const { data: { user: authUser } } = await supabase.auth.getUser()
      
      if (!authUser) {
        window.location.href = "/login"
        return
      }

      // Fetch user profile
      const { data: profile } = await supabase
        .from("users")
        .select("*")
        .eq("id", authUser.id)
        .single()

      if (profile) {
        setUser(profile)
        setFormData({
          name: profile.name || "",
          phone: profile.phone || "",
          class: profile.class || "",
          course: profile.course || "",
          profile_photo: profile.profile_photo || ""
        })
      }

      // Fetch registrations
      const { data: regs } = await supabase
        .from("registrations")
        .select(`
          id,
          status,
          registered_at,
          event_id,
          events (title, category, date, image, event_status)
        `)
        .eq("user_id", authUser.id)
        .order("registered_at", { ascending: false })

      setRegistrations(regs || [])

      // Fetch available events
      const registeredIds = regs?.map(r => r.event_id) || []
      const { data: evts } = await supabase
        .from("events")
        .select("*")
        .not("id", "in", registeredIds.length ? `(${registeredIds.join(",")})` : "(00000000-0000-0000-0000-000000000000)")
        .eq("event_status", "upcoming")
        .limit(4)
      
      setAvailableEvents(evts || [])

    } catch (err) {
      console.error("Profile fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { error } = await supabase
        .from("users")
        .update(formData)
        .eq("id", user.id)

      if (error) throw error
      setIsEditing(false)
      fetchProfile()
      alert("Profile synchronized successfully!")
    } catch (err: any) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadCertificate = async (reg: any) => {
    try {
      await generateCertificate({
        studentName: user.name,
        eventName: reg.events?.title || "Competition",
        date: new Date(reg.events?.date).toLocaleDateString(),
        certificateId: reg.id.substring(0, 8).toUpperCase(),
      })
    } catch (err: any) {
      alert("Certificate error: " + err.message)
    }
  }

  if (loading || !user) return (
    <div className="min-h-screen flex items-center justify-center bg-black">
       <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto py-24 px-4 space-y-16 animate-fade-in pb-40">
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Left: Identity Card */}
        <section className="w-full lg:w-96 shrink-0 space-y-8 glass p-10 rounded-[3rem] border border-white/5 relative overflow-hidden group">
           <div className="relative z-10 flex flex-col items-center text-center space-y-6">
              <div className="w-40 h-40 rounded-[2.5rem] glass p-2 border border-red-600/20 group-hover:scale-105 transition-transform duration-700">
                 <img 
                   src={user.profile_photo || `https://ui-avatars.com/api/?name=${user.name}&background=800&color=fff&size=200`} 
                   className="w-full h-full object-cover rounded-[2rem]"
                   alt="Profile"
                 />
              </div>
              <div className="space-y-1">
                 <h1 className="text-3xl font-black italic tracking-tighter uppercase italic">{user.name}</h1>
                 <p className="text-red-500 font-bold uppercase tracking-widest text-[10px] italic">{user.role.toUpperCase()} / {user.class || 'No Class'}</p>
                 <p className="text-gray-600 font-bold text-xs tracking-tighter">{user.email}</p>
              </div>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="w-full py-4 glass border-white/10 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/5 transition-all outline-none"
              >
                {isEditing ? 'CANCEL EDIT' : 'CONFIGURE PROFILE'}
              </button>
           </div>
           
           <div className="relative z-10 grid grid-cols-2 gap-4 pt-8 border-t border-white/5">
              <div className="text-center font-bold">
                 <div className="text-2xl font-black italic tracking-tighter text-red-600">{registrations.length}</div>
                 <div className="text-[8px] text-gray-500 uppercase tracking-widest font-black italic">REGISTERED</div>
              </div>
              <div className="text-center font-bold">
                 <div className="text-2xl font-black italic tracking-tighter text-red-600">
                    {registrations.filter(r => r.status === 'attended').length}
                 </div>
                 <div className="text-[8px] text-gray-500 uppercase tracking-widest font-black italic">ATTENDED</div>
              </div>
              <div className="text-center font-bold">
                 <div className="text-2xl font-black italic tracking-tighter text-red-600">
                    {registrations.filter(r => r.status === 'missed').length}
                 </div>
                 <div className="text-[8px] text-gray-500 uppercase tracking-widest font-black italic">MISSED</div>
              </div>
              <div className="text-center font-bold">
                 <div className="text-2xl font-black italic tracking-tighter text-red-600">
                    {registrations.filter(r => r.events?.event_status === 'upcoming').length}
                 </div>
                 <div className="text-[8px] text-gray-500 uppercase tracking-widest font-black italic">UPCOMING</div>
              </div>
           </div>
           
           <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
        </section>

        {/* Right: Main Content */}
        <section className="flex-1 space-y-12 w-full">
           <AnimatePresence mode="wait">
             {isEditing ? (
               <motion.div 
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 className="glass p-12 rounded-[3.5rem] border border-red-600/10"
               >
                 <h2 className="text-4xl font-black italic tracking-tighter uppercase mb-10 italic">SYSTEM CONFIGURATION</h2>
                 <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Full Identity</label>
                       <input required className="w-full bg-black/50 border border-white/10 px-8 py-5 rounded-3xl outline-none focus:border-red-500 transition-all font-bold italic" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Direct Phone Connection</label>
                       <input className="w-full bg-black/50 border border-white/10 px-8 py-5 rounded-3xl outline-none focus:border-red-500 transition-all font-bold italic" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Academic Class/Division</label>
                       <input className="w-full bg-black/50 border border-white/10 px-8 py-5 rounded-3xl outline-none focus:border-red-500 transition-all font-bold italic" value={formData.class} onChange={e => setFormData({...formData, class: e.target.value})} placeholder="Ex: FY-BCA-A" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Course/Major</label>
                       <input className="w-full bg-black/50 border border-white/10 px-8 py-5 rounded-3xl outline-none focus:border-red-500 transition-all font-bold italic" value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})} placeholder="Ex: BCA" />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                       <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Profile Identity Image (URL)</label>
                       <input className="w-full bg-black/50 border border-white/10 px-8 py-5 rounded-3xl outline-none focus:border-red-500 transition-all font-bold italic" value={formData.profile_photo} onChange={e => setFormData({...formData, profile_photo: e.target.value})} placeholder="https://..." />
                    </div>
                    <button type="submit" disabled={loading} className="md:col-span-2 py-6 bg-red-600 rounded-[2rem] font-black text-xl italic tracking-[0.2em] shadow-2xl transition-all uppercase active:scale-95 disabled:opacity-50 mt-4">
                       COMMIT CHANGES ⚡️
                    </button>
                 </form>
               </motion.div>
             ) : (
               <motion.div 
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: 20 }}
                 className="space-y-16"
               >
                  {/* Your Registrations */}
                  <div className="space-y-8">
                    <h2 className="text-5xl font-black italic tracking-tighter uppercase italic">YOUR ENTRIES</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {registrations.length === 0 ? (
                         <div className="md:col-span-2 py-24 glass rounded-[3rem] border border-white/5 text-center space-y-4">
                            <h3 className="text-xl font-black opacity-10 uppercase tracking-widest italic">No registrations tracked yet</h3>
                         </div>
                      ) : (
                        registrations.map((reg) => (
                          <div key={reg.id} className="glass p-8 rounded-[2.5rem] border border-white/5 space-y-6 group hover:border-red-600/30 transition-all relative overflow-hidden">
                             <div className="flex justify-between items-start relative z-10">
                                <div className="w-20 h-20 rounded-2xl overflow-hidden glass border border-white/5">
                                   <img src={reg.events?.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=200"} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Event" />
                                </div>
                                <button 
                                  onClick={() => handleDownloadCertificate(reg)}
                                  className="px-4 py-2 glass hover:bg-black rounded-xl text-[10px] font-black uppercase tracking-widest italic flex items-center gap-2 border border-red-900/40 text-red-500"
                                >
                                  📜 GET CERTIFICATE
                                </button>
                             </div>
                             
                             <div className="relative z-10">
                                <h3 className="text-2xl font-black italic tracking-tighter italic uppercase">{reg.events?.title}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                   <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest italic">{reg.events?.category} /</span>
                                   <span className="text-[10px] text-red-500 font-black uppercase tracking-widest italic">{new Date(reg.events?.date).toLocaleDateString()}</span>
                                </div>
                             </div>
                             
                             <div className="pt-4 border-t border-white/5 flex justify-between items-center relative z-10">
                                <div className="text-[10px] text-gray-600 font-black uppercase tracking-widest italic">Entry ID: {reg.id.substring(0, 8)}</div>
                                <span className="text-[10px] font-black italic text-green-500 italic uppercase">Confirmed ⚡</span>
                             </div>
                             {/* Glow */}
                             <div className="absolute -right-10 -bottom-10 w-24 h-24 bg-red-600 opacity-0 group-hover:opacity-[0.05] rounded-full blur-2xl transition-opacity duration-700"></div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Available Events for Registration */}
                  {availableEvents.length > 0 && (
                    <div className="space-y-8 pt-10 border-t border-white/5">
                      <div className="flex justify-between items-end">
                        <h2 className="text-4xl font-black italic tracking-tighter uppercase italic">EXPLORE NEW EVENTS</h2>
                        <a href="/events" className="text-xs text-red-500 font-bold uppercase tracking-widest hover:underline mb-2 italic">View All →</a>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {availableEvents.map((evt) => (
                          <div key={evt.id} className="glass p-6 rounded-[2.5rem] border border-white/5 flex gap-6 group hover:bg-white/[0.02] transition-all">
                             <div className="w-24 h-24 rounded-[1.5rem] overflow-hidden shrink-0">
                                <img src={evt.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=200"} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Event" />
                             </div>
                             <div className="flex-1 flex flex-col justify-between py-1">
                                <div>
                                   <h4 className="text-lg font-black italic uppercase tracking-tight">{evt.title}</h4>
                                   <p className="text-[10px] text-red-500 font-bold tracking-widest italic uppercase">{evt.category}</p>
                                </div>
                                <button 
                                  onClick={() => window.location.href = `/events/${evt.id}`}
                                  className="w-full mt-4 py-3 bg-white/5 hover:bg-red-600 rounded-xl text-[10px] font-black uppercase tracking-widest italic transition-all"
                                >
                                  REGISTER NOW →
                                </button>
                             </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
               </motion.div>
             )}
           </AnimatePresence>
        </section>
      </div>
    </div>
  )
}
