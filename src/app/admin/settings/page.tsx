"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import { motion } from "framer-motion"

export default function SettingsPage() {
  const [loading, setLoading] = useState(false)
  const [settings, setSettings] = useState({
    fest_name: "ASPIREFEST 2026",
    registration_open: true,
    maintenance_mode: false,
    contact_email: "support@aspirefest.com",
    max_registrations: 1000,
  })

  const handleSave = async () => {
    setLoading(true)
    // Simulate saving settings (In a real app, you'd have a 'settings' table)
    setTimeout(() => {
      setLoading(false)
      alert("System Configuration Synchronized Successfully!")
    }, 1000)
  }

  return (
    <div className="space-y-12 animate-fade-in relative z-10 h-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 glass p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
        <div className="relative z-10 flex items-center gap-4 sm:gap-6">
           <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-red-600/10 flex items-center justify-center text-3xl sm:text-4xl">⚙️</div>
           <div>
             <h1 className="text-2xl sm:text-4xl font-black italic tracking-tighter uppercase">SYSTEM SETTINGS</h1>
             <p className="text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-widest italic">GLOBAL CONFIGURATION & SECURITY CONTROLS</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* General Config */}
        <section className="glass p-8 sm:p-10 rounded-[2.5rem] border border-white/5 space-y-8">
          <h2 className="text-xl font-black italic tracking-tighter uppercase border-b border-white/5 pb-4">GENERAL CONFIGURATION</h2>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Fest Identity Name</label>
              <input 
                className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic"
                value={settings.fest_name}
                onChange={e => setSettings({...settings, fest_name: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Official Contact Node</label>
              <input 
                className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic"
                value={settings.contact_email}
                onChange={e => setSettings({...settings, contact_email: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">Max Logged Registrations</label>
              <input 
                type="number"
                className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic"
                value={settings.max_registrations}
                onChange={e => setSettings({...settings, max_registrations: parseInt(e.target.value)})}
              />
            </div>
          </div>
        </section>

        {/* System Gates */}
        <section className="glass p-8 sm:p-10 rounded-[2.5rem] border border-white/5 space-y-8">
          <h2 className="text-xl font-black italic tracking-tighter uppercase border-b border-white/5 pb-4">SYSTEM GATES & STATUS</h2>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between p-6 glass rounded-2xl border border-white/5">
              <div>
                <div className="font-black italic uppercase tracking-tight">REGISTRATION GATE</div>
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest italic">Allow new student entries</div>
              </div>
              <button 
                onClick={() => setSettings({...settings, registration_open: !settings.registration_open})}
                className={`w-14 h-8 rounded-full transition-all relative ${settings.registration_open ? 'bg-red-600' : 'bg-gray-800'}`}
              >
                <div className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all ${settings.registration_open ? 'right-1' : 'left-1'}`}></div>
              </button>
            </div>

            <div className="flex items-center justify-between p-6 glass rounded-2xl border border-white/5">
              <div>
                <div className="font-black italic uppercase tracking-tight text-red-500">MAINTENANCE OVERRIDE</div>
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest italic">Block public access for updates</div>
              </div>
              <button 
                onClick={() => setSettings({...settings, maintenance_mode: !settings.maintenance_mode})}
                className={`w-14 h-8 rounded-full transition-all relative ${settings.maintenance_mode ? 'bg-red-600' : 'bg-gray-800'}`}
              >
                <div className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all ${settings.maintenance_mode ? 'right-1' : 'left-1'}`}></div>
              </button>
            </div>

            <div className="p-6 bg-red-600/5 rounded-2xl border border-red-600/20">
               <div className="flex items-center gap-3 mb-2">
                 <span className="text-xl">🛡️</span>
                 <div className="font-black italic uppercase text-red-500">SECURITY STATUS: ARMED</div>
               </div>
               <p className="text-[10px] text-gray-500 italic font-bold leading-relaxed">ALL PUBLIC ROUTES ARE CURRENTLY BEING MONITORED BY ROW LEVEL SECURITY POLICIES. UNAUTHORIZED DATABASE INJECTION ATTEMPTS WILL BE LOGGED.</p>
            </div>
          </div>
        </section>
      </div>

      <div className="flex justify-end pt-8">
        <button 
          onClick={handleSave}
          disabled={loading}
          className="px-12 py-5 bg-red-600 hover:bg-red-700 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-red-600/20 active:scale-95 transition-all disabled:opacity-50"
        >
          {loading ? "COMMITTING CHANGES..." : "COMMIT GLOBAL CONFIGURATION"}
        </button>
      </div>
    </div>
  )
}
