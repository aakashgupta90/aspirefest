"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, User, LogOut, Settings, Calendar, ChevronDown, Shield } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const router = useRouter();

  async function checkUser() {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) {
      setUser(session.user);
      fetchProfile(session.user.id, session.user);
    }
  }

  async function fetchProfile(userId: string, authUser: any) {
    try {
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("id", userId)
        .single();
      
      if (error && error.code === 'PGRST116') {
        // User not in public.users table yet - Let's sync!
        const { data: newProfile } = await supabase.from("users").upsert({
          id: userId,
          email: authUser.email,
          name: authUser.user_metadata?.full_name || authUser.email.split('@')[0],
          role: authUser.email === 'guptaaakash2020123@gmail.com' ? 'admin' : 'student'
        }).select().single();
        if (newProfile) setProfile(newProfile);
      } else if (data) {
        // Double check for your specific email for guaranteed access
        if (authUser.email === 'guptaaakash2020123@gmail.com' && data.role !== 'admin') {
          await supabase.from("users").update({ role: 'admin' }).eq('id', userId);
          data.role = 'admin';
        }
        setProfile(data);
      }
    } catch (err) {
      console.error("Profile sync error:", err);
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    
    // Check session on load
    checkUser();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
       if (session?.user) {
         setUser(session.user);
         await fetchProfile(session.user.id, session.user);
       } else {
         setUser(null);
         setProfile(null);
       }
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setIsProfileOpen(false);
    router.push("/");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Events", path: "/events" },
    { name: "Gallery", path: "/gallery" },
    { name: "Sponsors", path: "/sponsors" },
    { name: "Contact", path: "/contact" },
  ];

  if (pathname.startsWith("/admin")) return null;

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/95 backdrop-blur-xl border-b border-white/5" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-3xl font-black text-red-600 tracking-tighter italic">
              ASPIREFEST
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className="text-gray-400 hover:text-white transition-all text-xs font-black uppercase tracking-widest italic"
              >
                {link.name}
              </Link>
            ))}

            {user ? (
               <div className="relative">
                  <button 
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-3 glass-thin px-4 py-2 rounded-full border border-white/10 hover:border-red-600/30 transition-all group"
                  >
                    <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-red-600/20 group-hover:border-red-600/50 transition-all">
                       <img 
                         src={profile?.profile_photo || `https://ui-avatars.com/api/?name=${profile?.name || user.email}&background=E50914&color=fff`} 
                         className="w-full h-full object-cover" 
                         alt="P" 
                       />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest italic max-w-[100px] truncate">{profile?.name?.split(' ')[0] || 'Member'}</span>
                    <ChevronDown size={14} className={`text-gray-500 group-hover:text-red-500 transition-all ${isProfileOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {isProfileOpen && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-3 w-56 glass p-2 rounded-[1.5rem] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-50 overflow-hidden"
                      >
                         <div className="px-4 py-3 border-b border-white/5 mb-2">
                            <p className="text-[8px] text-gray-500 font-black uppercase tracking-widest italic mb-0.5">SIGNED IN AS</p>
                            <p className="text-xs font-black uppercase tracking-tight truncate">{user.email}</p>
                         </div>
                         
                         <Link href="/profile" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-[10px] font-black uppercase tracking-widest italic transition-colors group">
                            <User size={14} className="text-red-500 group-hover:scale-110 transition-transform" /> Profile Hub
                         </Link>
                         <Link href="/profile" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-[10px] font-black uppercase tracking-widest italic transition-colors group">
                            <Calendar size={14} className="text-red-500 group-hover:scale-110 transition-transform" /> My Events
                         </Link>
                         <Link href="/profile" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-[10px] font-black uppercase tracking-widest italic transition-colors group">
                            <Settings size={14} className="text-red-500 group-hover:scale-110 transition-transform" /> Settings
                         </Link>

                         {profile?.role === 'admin' && (
                            <Link href="/admin" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-600/10 hover:bg-red-600/20 text-[10px] font-black uppercase tracking-widest italic transition-colors group mt-1 border border-red-600/20 text-red-500">
                               <Shield size={14} className="group-hover:scale-110 transition-transform" /> Admin Panel
                            </Link>
                         )}
                         
                         <button 
                           onClick={handleSignOut}
                           className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-600/10 text-[10px] font-black uppercase tracking-widest italic transition-colors text-red-500 border-t border-white/5 mt-2"
                         >
                            <LogOut size={14} /> System Exit
                         </button>

                         <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '12px 12px' }}></div>
                      </motion.div>
                    )}
                  </AnimatePresence>
               </div>
            ) : (
              <Link
                href="/login"
                className="bg-red-600 text-white px-8 py-2 rounded-full text-[10px] font-black uppercase tracking-widest italic hover:bg-red-700 transition-all hover:scale-105 transform shadow-2xl shadow-red-600/20 active:scale-95"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-400 hover:text-white glass-thin p-2 rounded-xl"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0a0a0a] border-t border-white/5 overflow-hidden"
          >
            <div className="px-6 pt-4 pb-8 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-3 text-lg font-black uppercase italic tracking-tighter border-b border-white/5 text-gray-400 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              {user ? (
                 <div className="space-y-4 pt-4">
                    <div className="flex items-center gap-4 p-4 glass rounded-2xl">
                       <img src={profile?.profile_photo || `https://ui-avatars.com/api/?name=${profile?.name || user.email}&background=E50914&color=fff`} className="w-12 h-12 rounded-full object-cover border-2 border-red-600/20" alt="P" />
                       <div>
                          <p className="text-sm font-black uppercase italic">{profile?.name || 'Member'}</p>
                          <p className="text-[10px] text-gray-500 font-black uppercase italic">{user.email}</p>
                       </div>
                    </div>
                    {profile?.role === 'admin' && (
                       <Link href="/admin" onClick={() => setIsMobileMenuOpen(false)} className="block py-4 px-6 bg-red-600/10 border border-red-600/20 rounded-2xl text-red-500 font-black uppercase italic text-sm text-center">🛡️ Admin Dashboard</Link>
                    )}
                    <Link href="/profile" onClick={() => setIsMobileMenuOpen(false)} className="block py-3 text-red-500 font-bold uppercase tracking-widest text-xs">Profile Hub →</Link>
                    <button onClick={handleSignOut} className="w-full py-4 bg-red-600/10 text-red-500 rounded-2xl font-black text-xs uppercase tracking-widest">System Exit</button>
                 </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-5 rounded-[2rem] text-center font-black bg-red-600 text-white shadow-2xl shadow-red-600/30 uppercase tracking-[0.2em] italic"
                >
                  Sign In
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

