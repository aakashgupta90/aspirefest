"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { motion, AnimatePresence } from "framer-motion"

export default function AdminUserManager() {
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) throw error
      setUsers(data || [])
    } catch (err) {
      console.error("Fetch users error:", err)
    } finally {
      setLoading(false)
    }
  }

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (u.phone && u.phone.includes(searchQuery))
  )

  const toggleDeactivation = async (id: string, currentStatus: boolean) => {
    // Note: This would typically update a 'deactivated' column which we need to add to schema or just use a flag
    // For now we'll simulate it as part of a metadata/role toggle if needed
    alert("User deactivation requires additional backend auth logic (Supabase Auth Admin SDK). Functionality simulated logic.")
  }

  return (
    <div className="space-y-12 animate-fade-in relative z-10 h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 glass p-8 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
        <div className="relative z-10 flex items-center gap-6">
           <div className="w-16 h-16 rounded-2xl bg-red-600/10 flex items-center justify-center text-4xl">👥</div>
           <div>
             <h1 className="text-4xl font-black italic tracking-tighter italic uppercase">USER MANAGER</h1>
             <p className="text-xs text-gray-500 font-bold uppercase tracking-widest italic tracking-wider">{users.length} TOTAL REGISTERED ACCOUNTS CONNECTED</p>
           </div>
        </div>
        
        <div className="relative w-full sm:w-96 group z-10">
          <input 
            type="text"
            placeholder="Search name, email, phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black/50 border border-white/10 px-6 py-4 rounded-2xl outline-none focus:border-red-500 transition-all font-bold italic h-16"
          />
        </div>

        {/* Decorative Glow Overlay */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none group-hover:opacity-[0.08] transition-opacity" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
      </div>

      <div className="glass rounded-[2.5rem] overflow-hidden border border-white/5 backdrop-blur-3xl min-h-[400px]">
        {loading && !users.length ? (
           <div className="p-20 text-center animate-pulse text-gray-700 italic font-bold">QUERYING USER REPOSITORY...</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 tabular-nums italic">
                <th className="p-8">IDENTITY PROFILE</th>
                <th className="p-8">ACADEMIC CONNECTION</th>
                <th className="p-8">CONTACT DETAILS</th>
                <th className="p-8">ACCESS ROLE</th>
                <th className="p-8 text-right">SYSTEM OPERATIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-white/5 hover:bg-white/[0.02] group transition-colors">
                  <td className="p-8">
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-lg font-black bg-white/5 border border-white/10 overflow-hidden">
                           {user.profile_photo ? <img src={user.profile_photo} className="w-full h-full object-cover" /> : user.name.charAt(0)}
                        </div>
                        <div>
                           <div className="font-black italic text-base uppercase tracking-tight">{user.name}</div>
                           <div className="text-[10px] text-gray-600 font-bold tracking-widest italic tabular-nums">{user.id.substring(0, 13)}...</div>
                        </div>
                     </div>
                  </td>
                  <td className="p-8">
                    <div className="space-y-1">
                      <div className="font-bold italic text-sm">{user.course || 'NOT SET'}</div>
                      <div className="text-[10px] text-red-500 font-black tracking-widest italic uppercase">{user.class || 'N/A Class'}</div>
                    </div>
                  </td>
                  <td className="p-8">
                    <div className="text-sm font-bold tabular-nums italic tracking-tighter">{user.email}</div>
                    <div className="text-[10px] text-gray-500 font-bold tracking-widest">{user.phone || 'NO PHONE ATTACHED'}</div>
                  </td>
                  <td className="p-8">
                    <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      user.role === 'admin' ? 'bg-red-600 shadow-lg shadow-red-900/20' : 'bg-white/10 text-gray-400'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="p-8 text-right">
                    <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="px-4 py-2 glass hover:bg-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest italic">View Activity</button>
                      <button className="px-4 py-2 glass hover:bg-red-600/20 text-red-500 border-red-900/30 rounded-xl text-[10px] font-black uppercase tracking-widest italic">Restrict</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        
        {!loading && filteredUsers.length === 0 && (
           <div className="p-40 text-center text-gray-700 italic font-bold uppercase tracking-widest">No matching user records detected in database</div>
        ) }
      </div>
    </div>
  )
}
