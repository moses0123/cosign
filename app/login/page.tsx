"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2, Shield } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Server error. Please verify the API route exists.");
      }

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      // Direct authenticated user to dashboard
      router.push("/dashboard");
      router.refresh();
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col items-center justify-center p-6 selection:bg-cyan-100 selection:text-cyan-900">
      
      {/* Visual Logo Header */}
      <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-zinc-900 mb-8 group">
        <div className="h-8 w-8 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md shadow-cyan-500/20 group-hover:scale-105 transition">
          <span className="text-white font-extrabold text-lg">C</span>
        </div>
        Cosign
      </Link>

      {/* Main Login Form Box */}
      <div className="w-full max-w-md bg-zinc-50 border border-zinc-200 rounded-2xl p-8 shadow-xl shadow-zinc-200/50 space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-normal text-zinc-900 font-serif tracking-tight">Welcome back</h1>
          <p className="text-xs text-zinc-500">Enter your credentials to access your secure dashboard.</p>
        </div>

        {errorMsg && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-600 text-center font-medium">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Email Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-600" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              disabled={loading}
              className="w-full bg-white border border-zinc-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition disabled:opacity-50"
            />
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-zinc-600" htmlFor="password">
                Password
              </label>
              <Link 
                href="/forgot" 
                className="text-[11px] text-cyan-600 hover:underline transition"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                disabled={loading}
                className="w-full bg-white border border-zinc-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl pl-4 pr-10 py-3 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Action Submission Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold text-sm py-3 rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50 shadow-md shadow-cyan-500/10 mt-2 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <div className="pt-4 border-t border-zinc-200 text-center">
          <p className="text-xs text-zinc-500">
            Don&apos;t have an account?{" "}
            <Link 
              href="/signup" 
              className="text-cyan-600 font-medium hover:underline transition"
            >
              Get started free
            </Link>
          </p>
        </div>
      </div>

      {/* Trust Badge Footnote */}
      <div className="mt-8 flex items-center gap-1.5 text-[11px] text-zinc-400 font-medium">
        <Shield className="h-3.5 w-3.5 text-zinc-400" />
        Bank-grade 256-bit SSL encryption.
      </div>

    </div>
  );
}