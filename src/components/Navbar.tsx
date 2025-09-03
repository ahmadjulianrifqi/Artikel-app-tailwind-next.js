"use client";

import Link from "next/link";
import { useAuth } from "@/app/hooks/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="flex justify-between items-center p-4 bg-slate-800 text-white">
      <Link href="/" className="font-bold">ArticleApp</Link>

      {user ? (
        <div className="flex items-center space-x-4">
          {user.avatar && (
            <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full"/>
          )}
          <span>{user.name}</span>
          <button
            onClick={logout}
            className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="space-x-4">
          <Link href="/auth/login">Login</Link>
          <Link href="/auth/register">Register</Link>
        </div>
      )}
    </nav>
  );
}
