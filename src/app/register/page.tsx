"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { supabase } from "@/lib/supabase"
import { motion } from "framer-motion"

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    class: "",
    course: "",
    profile_photo: "",
  })
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      setLoading(false)
      return
    }

    try {
      // 1. Sign up user in Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.name,
          },
        },
      })

      if (authError) throw authError

      if (authData.user) {
        // 2. Clear out existing user if somehow present or just insert
        const { error: dbError } = await supabase.from("users").upsert({
          id: authData.user.id,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          class: formData.class,
          course: formData.course,
          profile_photo: formData.profile_photo,
          role: "student", // default role
        })

        if (dbError) throw dbError

        router.push("/profile")
      }
    } catch (err: any) {
      setError(err.message || "An error occurred during registration")
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="min-h-[90vh] flex items-center justify-center py-12 px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl p-8 glass rounded-2xl shadow-2xl"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Create Account</h1>
          <p className="text-gray-400">Join the biggest college fest of the year</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/20 border border-red-500/50 text-red-100 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <input
              name="name"
              type="text"
              required
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-red-500 transition-colors"
              placeholder="Aakash Sharma"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <input
              name="email"
              type="email"
              required
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-red-500 transition-colors"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Phone Number</label>
            <input
              name="phone"
              type="tel"
              required
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-red-500 transition-colors"
              placeholder="+91 9167029360"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              name="password"
              type="password"
              required
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-red-500 transition-colors"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Confirm Password</label>
            <input
              name="confirmPassword"
              type="password"
              required
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-red-500 transition-colors"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Class / Year</label>
            <input
              name="class"
              type="text"
              required
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-red-500 transition-colors"
              placeholder="TE - CSE"
              value={formData.class}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Course Name</label>
            <input
              name="course"
              type="text"
              required
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-red-500 transition-colors"
              placeholder="B.Tech"
              value={formData.course}
              onChange={handleChange}
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2">Profile Photo URL (Optional)</label>
            <input
              name="profile_photo"
              type="url"
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-red-500 transition-colors placeholder:text-gray-700"
              placeholder="https://images.unsplash.com/profile-photo..."
              value={formData.profile_photo}
              onChange={handleChange}
            />
          </div>

          <div className="md:col-span-2 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-lg font-bold bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 transition-all transform hover:scale-[1.01] active:scale-95 disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Join ASPIREFEST"}
            </button>
          </div>
        </form>

        <div className="mt-8 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link href="/login" className="text-red-500 hover:underline font-medium">
            Login now
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
