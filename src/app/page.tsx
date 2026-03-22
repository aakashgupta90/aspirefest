"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import HeroSection from "@/components/home/Hero"
import EventCarousel from "@/components/home/EventCarousel"
import DailyThemes from "@/components/home/DailyThemes"
import GalleryPreview from "@/components/home/GalleryPreview"
import SponsorsSlider from "@/components/home/SponsorsSlider"

export default function Home() {
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([])
  const [recentEvents, setRecentEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHomeData()
  }, [])

  const fetchHomeData = async () => {
    try {
      setLoading(true)
      const [upcoming, recent] = await Promise.all([
        supabase.from("events").select("*").eq("show_on_home", true).eq("event_status", "upcoming").order("date", { ascending: true }),
        supabase.from("events").select("*").eq("show_on_home", true).in("event_status", ["completed", "recent"]).order("date", { ascending: false })
      ])

      setUpcomingEvents(upcoming.data || [])
      setRecentEvents(recent.data || [])
    } catch (err) {
      console.error("Home data fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-8 pb-20 overflow-x-hidden">
      <HeroSection />
      
      <div className="-mt-32 relative z-20 space-y-24">
        {/* Upcoming Events Section */}
        {upcomingEvents.length > 0 && (
          <EventCarousel title="Upcoming Events" events={upcomingEvents as any} />
        )}

        <DailyThemes />

        {/* Recent Events Section */}
        {recentEvents.length > 0 && (
          <EventCarousel title="Recent Events" events={recentEvents as any} />
        )}

        <GalleryPreview />

        <SponsorsSlider />
        
        {/* Final CTA Section */}
        <section className="py-24 px-4">
           <div className="max-w-7xl mx-auto glass p-12 rounded-[4rem] text-center space-y-8 relative overflow-hidden border border-red-600/10">
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-transparent"></div>
              <div className="relative z-10 space-y-4">
                 <h2 className="text-6xl font-black italic italic tracking-tighter italic">DON'T MISS THE HYPE</h2>
                 <p className="text-gray-400 font-bold uppercase tracking-widest text-sm max-w-2xl mx-auto italic">ASPIREFEST 2026 is going to be the biggest celebration yet. Register now and secure your entry for the ultimate showdown.</p>
              </div>
              <div className="relative z-10 flex flex-wrap justify-center gap-6 pt-4">
                 <a href="/register" className="px-12 py-5 bg-red-600 hover:bg-red-700 rounded-full font-black text-xl italic tracking-[0.2em] shadow-2xl transition-all hover:scale-105 active:scale-95">REGISTER NOW 🚀</a>
                 <a href="/events" className="px-12 py-5 glass hover:bg-white/10 rounded-full font-black text-xl italic tracking-[0.2em] transition-all">VIEW ALL EVENTS</a>
              </div>
           </div>
        </section>
      </div>
    </div>
  )
}
