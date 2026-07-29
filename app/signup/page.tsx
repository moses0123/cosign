"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, ShieldCheck, Mail, CheckCircle2 } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();

  // Form state without phone
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"signup" | "otp" | "success">("signup");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  // Step 1: Trigger Sign Up & Request Email OTP
  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to initiate registration");
      }

      setStep("otp");
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Submit and Verify the 6-digit OTP Code
  const handleOtpVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, otp }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Verification failed");
      }

      setStep("success");

      // Redirect to dashboard after brief pause
      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col items-center justify-center p-6 selection:bg-cyan-100 selection:text-cyan-900">
      
      {/* Visual Logo Header */}
      <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-zinc-900 mb-6 group">
        <div className="h-8 w-8 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md shadow-cyan-500/20 group-hover:scale-105 transition">
          <span className="text-white font-extrabold text-lg">C</span>
        </div>
        Cosign
      </Link>

      <div className="w-full max-w-md bg-zinc-50 border border-zinc-200 rounded-2xl p-8 shadow-xl shadow-zinc-200/50 space-y-6">
        
        {/* STEP 1: INITIAL REGISTRATION FORM */}
        {step === "signup" && (
          <>
            <div className="space-y-1.5 text-center">
              <h1 className="text-2xl font-normal text-zinc-900 font-serif tracking-tight">Create your account</h1>
              <p className="text-xs text-zinc-500">Your first 3 signatures are on us. No credit card required.</p>
            </div>

            {errorMsg && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-600 text-center font-medium">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSignupSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-700" htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  disabled={loading}
                  className="w-full bg-white border border-zinc-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl px-4 py-2.5 text-sm text-zinc-900 outline-none transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-700" htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  disabled={loading}
                  className="w-full bg-white border border-zinc-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl px-4 py-2.5 text-sm text-zinc-900 outline-none transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-700" htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  required
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  disabled={loading}
                  className="w-full bg-white border border-zinc-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl px-4 py-2.5 text-sm text-zinc-900 outline-none transition"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold text-sm py-3 rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50 shadow-md shadow-cyan-500/10 mt-4 cursor-pointer"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Continue to Verification"}
              </button>
            </form>
          </>
        )}

        {/* STEP 2: OTP VERIFICATION SCREEN */}
        {step === "otp" && (
          <>
            <div className="space-y-2 text-center">
              <div className="h-10 w-10 bg-cyan-50 text-cyan-600 border border-cyan-200 rounded-xl flex items-center justify-center mx-auto">
                <Mail className="h-5 w-5" />
              </div>
              <h1 className="text-2xl font-normal text-zinc-900 font-serif tracking-tight">Check your inbox</h1>
              <p className="text-xs text-zinc-500">
                We sent a 6-digit verification code to <span className="font-semibold text-zinc-800">{form.email}</span>.
              </p>
            </div>

            {errorMsg && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-600 text-center font-medium">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleOtpVerify} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-700 text-center block" htmlFor="otp">
                  Enter 6-Digit Code
                </label>
                <input
                  id="otp"
                  type="text"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  className="w-full bg-white border border-zinc-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl px-4 py-3 text-center text-xl font-mono tracking-widest text-zinc-900 outline-none transition"
                />
              </div>

              <button
                type="submit"
                disabled={loading || otp.length < 6}
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold text-sm py-3 rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50 shadow-md shadow-cyan-500/10 cursor-pointer"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Verify & Access Dashboard"}
              </button>
            </form>

            <button
              type="button"
              onClick={() => setStep("signup")}
              className="w-full text-center text-xs text-zinc-500 hover:text-zinc-800 transition"
            >
              ← Back to registration details
            </button>
          </>
        )}

        {/* STEP 3: SUCCESS STATE */}
        {step === "success" && (
          <div className="text-center py-6 space-y-3">
            <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto animate-bounce" />
            <h2 className="text-2xl font-serif text-zinc-900">Email Verified!</h2>
            <p className="text-xs text-zinc-500">Redirecting you to your Cosign dashboard...</p>
          </div>
        )}

        <div className="pt-4 border-t border-zinc-200 text-center">
          <p className="text-xs text-zinc-500">
            Already have an account?{" "}
            <Link href="/login" className="text-cyan-600 font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>

      </div>

      <div className="mt-6 flex items-center gap-1.5 text-[11px] text-zinc-400 font-medium">
        <ShieldCheck className="h-3.5 w-3.5" />
        Fully eIDAS, UETA & ESIGN Act compliant legal signatures.
      </div>

    </div>
  );
}