"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Plus, LogOut, LayoutDashboard, User } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/dashboard" className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-sky-500 rounded-xl flex items-center justify-center text-white font-extrabold text-lg shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
            C
          </div>
          <span className="font-bold text-slate-900 text-xl tracking-tight">
            Cosign
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-6">
          <Link
            href="/dashboard"
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              pathname === "/dashboard"
                ? "text-sky-600 font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <LayoutDashboard className="w-4 h-4" /> Dashboard
          </Link>

          <Link
            href="/dashboard/send"
            className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white font-medium text-sm rounded-xl flex items-center gap-2 shadow-md shadow-sky-500/20 transition-all hover:shadow-sky-500/30 active:scale-95"
          >
            <Plus className="w-4 h-4" /> Send Document
          </Link>

          {/* User Profile / Logout Dropdown Placeholder */}
          <div className="pl-4 border-l border-slate-200 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-semibold text-xs border border-sky-200">
              M
            </div>
            <Link
              href="/login"
              className="p-2 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}