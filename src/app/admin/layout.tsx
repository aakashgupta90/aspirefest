"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { supabase } from "@/lib/supabase"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

const menuItems = [
  { name: "Dashboard", href: "/admin", icon: "📊" },
  { name: "Event Manager", href: "/admin/events", icon: "🎟️" },
  { name: "Gallery Manager", href: "/admin/gallery", icon: "🖼️" },
  { name: "Sponsor Manager", href: "/admin/sponsors", icon: "🤝" },
  { name: "User Manager", href: "/admin/users", icon: "👥" },
  { name: "Registrations", href: "/admin/registrations", icon: "📝" },
  { name: "Settings", href: "/admin/settings", icon: "⚙️" },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)
  const [profile, setProfile] = useState<any>(null)
  const router = useRouter()
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useEffect(() => {
    checkAdmin()
  }, [])

  const checkAdmin = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        router.push("/admin/login")
        return
      }

      const { data, error } = await supabase
        .from("users")
        .select("role, name, email")
        .eq("id", user.id)
        .single()

      // If profile is missing but it's the whitelisted email, we grant access and will sync below
      const isWhitelisted = user.email === 'guptaaakash2020123@gmail.com';
      const isUserAdmin = data?.role === "admin" || isWhitelisted;

      if ((error && !isWhitelisted) || !isUserAdmin) {
        router.push("/admin/login?error=unauthorized")
        return
      }

      // Ensure DB is in sync if they are whitelisted via email
      if (isWhitelisted && data?.role !== 'admin') {
        const { data: updatedProfile } = await supabase.from("users").upsert({ 
          id: user.id, 
          email: user.email,
          name: data?.name || user.email?.split('@')[0] || "Admin",
          role: 'admin' 
        }).select().single();
        if (updatedProfile) setProfile(updatedProfile);
      } else {
        setProfile(data)
      }
      setIsAdmin(true)
    } catch (err) {
      console.error("Admin check error:", err)
      router.push("/admin/login")
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  const isLoginPage = pathname === "/admin/login"

  if (loading && !isLoginPage) return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  )

  if (isLoginPage) return <>{children}</>

  if (!isAdmin) return null

  return (
    <div className="min-h-screen bg-black text-white flex overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? "280px" : "80px" }}
        className="glass border-r border-white/10 h-screen sticky top-0 flex flex-col z-50 overflow-hidden"
      >
        <div className="p-6 flex items-center gap-4 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-red-900 flex items-center justify-center shrink-0">
            <span className="font-extrabold italic text-sm">AF</span>
          </div>
          {sidebarOpen && <span className="font-black text-xl italic tracking-tighter">ADMIN PANEL</span>}
        </div>

        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-4 p-4 rounded-2xl transition-all group overflow-hidden ${pathname === item.href
                  ? "bg-red-600/20 text-red-500 shadow-lg shadow-red-600/10 border border-red-600/30"
                  : "hover:bg-white/5 text-gray-400 font-bold"
                }`}
            >
              <span className="text-xl shrink-0 group-hover:scale-110 transition-transform">{item.icon}</span>
              {sidebarOpen && <span className="font-bold truncate">{item.name}</span>}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-red-600/10 text-red-500 transition-colors"
          >
            <span className="text-xl">🚪</span>
            {sidebarOpen && <span className="font-bold">System Exit</span>}
          </button>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 text-gray-400"
          >
            <span className="text-xl">{sidebarOpen ? "⬅️" : "➡️"}</span>
            {sidebarOpen && <span className="font-bold">Collapse</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto bg-[#050505]">
        {/* Top Header */}
        <header className="glass-thin sticky top-0 z-40 px-8 py-4 border-b border-white/5 backdrop-blur-3xl flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h2 className="text-sm font-black uppercase text-gray-500 tracking-[0.2em]">ASPIREFEST / <span className="text-white italic">{menuItems.find(m => m.href === pathname)?.name || "Page"}</span></h2>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-bold">{profile?.name || "Administrator"}</div>
              <div className="text-[10px] text-red-600 font-black tracking-widest uppercase">Verified System Access</div>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-red-600/30 overflow-hidden glass">
              <img src={`https://ui-avatars.com/api/?name=${profile?.name || 'Admin'}&background=800&color=fff`} alt="Admin" />
            </div>
          </div>
        </header>

        {/* Content Wrapper */}
        <div className="flex-1 w-full max-w-[1200px] mx-auto p-4 sm:p-6 lg:p-8 pb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full pt-4 md:pt-6"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
