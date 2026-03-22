// src/lib/auth.ts
// Helper functions for authentication and role based access
import { supabase } from "@/lib/supabase";
import { cookies } from "next/headers";

/**
 * Get the current user session (client side). Returns null if not logged in.
 */
export async function getUser() {
  const { data, error } = await supabase.auth.getUser();
  if (error) console.error("Supabase auth error:", error);
  return data?.user ?? null;
}

/**
 * Server‑side helper to fetch the user from the request cookies.
 * Used in API routes and server components.
 */
export async function getUserFromServer() {
  const cookieStore = cookies();
  const supabaseClient = supabase;
  const { data, error } = await supabaseClient.auth.getUser();
  if (error) console.error(error);
  return data?.user ?? null;
}

/**
 * Simple role guard – returns true if the user has the required role.
 */
export async function hasRole(required: "admin" | "student") {
  const user = await getUserFromServer();
  if (!user) return false;
  // We store role in the `role` column of the `users` table.
  const { data, error } = await supabase
    .from("users")
    .select("role")
    .eq("id", user.id)
    .single();
  if (error) {
    console.error(error);
    return false;
  }
  return data?.role === required;
}
