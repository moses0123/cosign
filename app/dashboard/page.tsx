"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  FileText, 
  Plus, 
  Search, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  MoreVertical, 
  User, 
  LogOut,
  ChevronRight
} from "lucide-react";

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Sample data matching the document workflow preview
  const recentDocs = [
    { id: "1", name: "NDA_Agreement_v3.pdf", recipient: "Sarah Chen", date: "2 mins ago", status: "Signed", color: "bg-cyan-50 text-cyan-700 border-cyan-200" },
    { id: "2", name: "ServiceContract_Q4.pdf", recipient: "Marcus Webb", date: "18 mins ago", status: "Pending", color: "bg-amber-50 text-amber-700 border-amber-200" },
    { id: "3", name: "EmploymentOffer_J.Lee.pdf", recipient: "Jamie Lee", date: "1 hour ago", status: "Viewed", color: "bg-purple-50 text-purple-700 border-purple-200" },
    { id: "4", name: "Vendor_Agreement_Final.pdf", recipient: "Alex Rivera", date: "1 day ago", status: "Signed", color: "bg-cyan-50 text-cyan-700 border-cyan-200" },
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-cyan-100 selection:text-cyan-900">
      
      {/* 1. TOP NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur-md px-6 lg:px-12 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-xl tracking-tight text-zinc-900">
            <div className="h-8 w-8 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md shadow-cyan-500/20">
              <span className="text-white font-extrabold text-lg">C</span>
            </div>
            Cosign
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-600 font-medium">
            <Link href="/dashboard" className="text-zinc-900 font-semibold">Documents</Link>
            <Link href="#" className="hover:text-zinc-900 transition">Templates</Link>
            <Link href="#" className="hover:text-zinc-900 transition">Settings</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button className="h-9 w-9 bg-zinc-100 border border-zinc-200 rounded-full flex items-center justify-center text-zinc-700 hover:bg-zinc-200 transition">
            <User className="h-4 w-4" />
          </button>
          <Link href="/login" className="text-zinc-500 hover:text-zinc-800 p-2 transition">
            <LogOut className="h-4 w-4" />
          </Link>
        </div>
      </header>

      {/* 2. DASHBOARD BODY */}
      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-8 space-y-8">
        
        {/* Welcome & Primary CTA Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 pb-6">
          <div>
            <h1 className="text-3xl font-serif font-normal text-zinc-900 tracking-tight">Your Workspace</h1>
            <p className="text-xs text-zinc-500 mt-1">Manage, track, and send your legally binding agreements.</p>
          </div>

          <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition flex items-center justify-center gap-2 shadow-md shadow-cyan-500/20 self-start sm:self-auto cursor-pointer">
            <Plus className="h-4 w-4" /> Send Document
          </button>
        </div>

        {/* METRICS STATS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-zinc-50 border border-zinc-200 p-5 rounded-2xl space-y-2">
            <div className="flex items-center justify-between text-zinc-500 text-xs font-medium">
              <span>Total Sent</span>
              <FileText className="h-4 w-4 text-zinc-400" />
            </div>
            <p className="text-3xl font-serif text-zinc-900 font-normal">12</p>
          </div>

          <div className="bg-zinc-50 border border-zinc-200 p-5 rounded-2xl space-y-2">
            <div className="flex items-center justify-between text-amber-600 text-xs font-medium">
              <span>Pending Signatures</span>
              <Clock className="h-4 w-4 text-amber-500" />
            </div>
            <p className="text-3xl font-serif text-zinc-900 font-normal">3</p>
          </div>

          <div className="bg-zinc-50 border border-zinc-200 p-5 rounded-2xl space-y-2">
            <div className="flex items-center justify-between text-emerald-600 text-xs font-medium">
              <span>Completed</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            </div>
            <p className="text-3xl font-serif text-zinc-900 font-normal">9</p>
          </div>
        </div>

        {/* RECENT DOCUMENTS TABLE CONTAINER */}
        <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 space-y-6 shadow-sm">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-lg font-serif font-normal text-zinc-900">Recent Activity</h3>

            {/* Search Input Filter */}
            <div className="relative w-full sm:w-64">
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input 
                type="text" 
                placeholder="Search document name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-zinc-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl pl-9 pr-4 py-2 text-xs text-zinc-900 outline-none transition"
              />
            </div>
          </div>

          {/* Document Rows */}
          <div className="space-y-3">
            {recentDocs.map((doc) => (
              <div 
                key={doc.id} 
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-white border border-zinc-200 hover:border-zinc-300 transition gap-4 shadow-sm"
              >
                <div className="flex items-center gap-3.5">
                  <div className="h-10 w-10 rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100 flex items-center justify-center shrink-0">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-900">{doc.name}</h4>
                    <p className="text-xs text-zinc-500">Recipient: {doc.recipient}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6">
                  <span className="text-xs text-zinc-400">{doc.date}</span>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-md border ${doc.color}`}>
                    {doc.status}
                  </span>
                  <button className="p-1.5 hover:bg-zinc-100 rounded-lg text-zinc-400 hover:text-zinc-700 transition">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </main>

    </div>
  );
}