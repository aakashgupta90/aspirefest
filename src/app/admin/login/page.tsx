"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { supabase } from "@/lib/supabase"
import { motion } from "framer-motion"

function AdminLoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (searchParams.get("error") === "unauthorized") {
      setError("Access Denied. Administrators Only.")
    }
  }, [searchParams])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (authError) throw authError

      if (data.user) {
        // Fetch user role
        const { data: userData, error: userError } = await supabase
          .from("users")
          .select("role")
          .eq("id", data.user.id)
          .single()

        const isWhitelisted = data.user.email === 'guptaaakash2020123@gmail.com';
        if (userError && !isWhitelisted) throw userError

        const isAdminUser = userData?.role === "admin" || data.user.email === 'guptaaakash2020123@gmail.com';

        if (isAdminUser) {
          // If whitelisted by email but DB role is wrong, update it!
          if (userData?.role !== 'admin' && data.user.email === 'guptaaakash2020123@gmail.com') {
             await supabase.from("users").update({ role: 'admin' }).eq('id', data.user.id);
          }
          router.push("/admin")
        } else {
          // Force sign out if not admin to prevent accidental session reuse in admin panel
          await supabase.auth.signOut()
          setError("Access Denied. Admins only.")
        }
      }
    } catch (err: any) {
      setError(err.message || "An error occurred during login")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#050505]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-10 glass rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden"
      >
        <div className="text-center mb-10 relative z-10">
          <div className="w-16 h-16 bg-red-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-2xl shadow-red-600/30">
             <span className="text-3xl">🛡️</span>
          </div>
          <h1 className="text-4xl font-black italic tracking-tighter uppercase italic">ADMIN CORE</h1>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mt-2 italic">SECURE GATEWAY ACCESS</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-black uppercase tracking-widest italic text-center"
          >
            ⚠️ {error}
          </motion.div>
        )}

        <form onSubmit={handleLogin} className="space-y-6 relative z-10">
          <div className="space-y-2">
            <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">ADMIN CREDENTIAL</label>
            <input
              type="email"
              required
              className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-red-500 transition-all font-bold italic"
              placeholder="admin@aspirefest.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] text-gray-500 font-black tracking-widest uppercase italic ml-4">SECURITY PASSCODE</label>
            <input
              type="password"
              required
              className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-red-500 transition-all font-bold italic"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] bg-red-600 hover:bg-red-700 transition-all shadow-2xl shadow-red-600/20 active:scale-95 disabled:opacity-50 mt-4 italic"
          >
            {loading ? "AUTHENTICATING..." : "AUTHORIZE ACCESS ⚡️"}
          </button>
        </form>

        <div className="mt-10 text-center relative z-10">
           <Link href="/" className="text-[10px] text-gray-600 font-black uppercase tracking-widest hover:text-red-500 transition-colors italic">
              ← Return to Public Terminal
           </Link>
        </div>

        {/* Glow */}
        <div className="absolute -right-20 -bottom-20 w-60 h-60 bg-red-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      </motion.div>
    </div>
  )
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <AdminLoginForm />
    </Suspense>
  )
}
