import Link from "next/link";
import { 
  ArrowRight, 
  Check, 
  FileText, 
  Zap, 
  Layers, 
  ShieldCheck, 
  Grid, 
  Star 
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-cyan-100 selection:text-cyan-900">
      
      {/* 1. STICKY HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md border-b border-zinc-200 bg-white/80 px-6 lg:px-16 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-zinc-900">
            <div className="h-8 w-8 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md shadow-cyan-500/20">
              <span className="text-white font-extrabold text-lg">M</span>
            </div>
            Cosign
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-600 font-medium">
            <Link href="#solutions" className="hover:text-zinc-900 transition">Solutions</Link>
            <Link href="#features" className="hover:text-zinc-900 transition">Features</Link>
            <Link href="#templates" className="hover:text-zinc-900 transition">Templates</Link>
            <Link href="#pricing" className="hover:text-zinc-900 transition">Pricing</Link>
          </nav>
        </div>

        <div className="flex items-center gap-5">
          <Link href="/login" className="text-sm text-zinc-600 hover:text-zinc-900 transition font-medium">
            Sign in
          </Link>
          <Link href="/signup" className="text-sm bg-cyan-500 text-white hover:bg-cyan-600 px-4 py-2 rounded-lg font-semibold transition shadow-md shadow-cyan-500/10">
            Start free
          </Link>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative px-6 lg:px-16 pt-16 pb-24 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          
          <h1 className="text-5xl md:text-6xl font-normal text-zinc-900 tracking-tight leading-[1.1] font-serif">
            Sign documents <span className="italic text-cyan-600 font-serif">at the speed</span> of thought.
          </h1>
          
          <p className="text-zinc-600 text-lg max-w-md leading-relaxed">
            Send, sign, and manage legally binding documents in seconds. No fax machines. No printing. No chasing down signatures.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-zinc-50 border border-zinc-200 focus:border-cyan-500 focus:bg-white focus:ring-1 focus:ring-cyan-500 rounded-xl px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition w-full sm:max-w-xs"
            />
            <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold text-sm px-6 py-3 rounded-xl transition flex items-center justify-center gap-2 whitespace-nowrap shadow-md shadow-cyan-500/10">
              Get started free <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          
          <p className="text-xs text-zinc-500">Free forever for 3 docs/month. No credit card required.</p>
        </div>

        {/* Hero Interactive Window Mockup */}
        <div className="lg:col-span-6">
          <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 shadow-xl shadow-zinc-200/50 relative overflow-hidden">
            <div className="flex items-center justify-between pb-6 border-b border-zinc-200">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs text-zinc-400 font-mono">cosign.app/dashboard</span>
              <button className="bg-cyan-50 text-cyan-700 hover:bg-cyan-100 border border-cyan-200 font-medium text-xs px-3 py-1.5 rounded-lg transition flex items-center gap-1">
                + Send doc
              </button>
            </div>

            <div className="pt-6 space-y-4">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400">Recent Activity</span>
              
              {/* Document Mock Rows */}
              {[
                { name: "NDA_Agreement_v3.pdf", user: "Sarah Chen", time: "2m ago", status: "Signed", color: "bg-cyan-50 text-cyan-700 border border-cyan-200" },
                { name: "ServiceContract_Q4.pdf", user: "Marcus Webb", time: "18m ago", status: "Pending", color: "bg-amber-50 text-amber-700 border border-amber-200" },
                { name: "EmploymentOffer_J.Lee.pdf", user: "Jamie Lee", time: "1h ago", status: "Viewed", color: "bg-purple-50 text-purple-700 border border-purple-200" },
              ].map((doc, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white border border-zinc-200 shadow-sm transition">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-500">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-zinc-900">{doc.name}</p>
                      <p className="text-[11px] text-zinc-500">{doc.user}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] text-zinc-400">{doc.time}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${doc.color}`}>{doc.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. TRUSTED BY / METRICS SECTION */}
      <section className="px-6 lg:px-16 py-12 max-w-7xl mx-auto border-t border-zinc-200">
        <p className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 text-center mb-6">Trusted by legal and finance teams at</p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-sm font-serif text-zinc-500">
          <span>Northgate Legal</span>
          <span>Apex Capital</span>
          <span>Meridian Health</span>
          <span>Orion Tech</span>
          <span>Vantage Partners</span>
          <span>Crestline Group</span>
        </div>
      </section>

      {/* 4. VALUE PROPOSITION FEATURE GRID */}
      <section id="features" className="px-6 lg:px-16 py-20 max-w-7xl mx-auto space-y-12">
        <div className="max-w-xl space-y-4">
          <span className="px-2.5 py-1 rounded-md bg-zinc-100 text-[11px] text-zinc-600 border border-zinc-200 font-mono">Why Cosign</span>
          <h2 className="text-4xl font-normal text-zinc-900 font-serif tracking-tight">
            Everything your legal team has been asking for.
          </h2>
          <p className="text-zinc-600 text-base">
            Purpose-built for the modern contract workflow. Not a bolted-on feature in a suite of tools nobody uses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="bg-zinc-50/50 border border-zinc-200 p-8 rounded-2xl space-y-4">
            <div className="h-10 w-10 bg-white border border-zinc-200 rounded-xl flex items-center justify-center text-cyan-600 shadow-sm">
              <Layers className="h-5 w-5" />
            </div>
            <h4 className="text-lg font-medium text-zinc-900">Reusable document templates that actually work</h4>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Build once, send forever. Create smart templates with conditional fields, dynamic signer roles, and logic-based routing for complex multi-party agreements.
            </p>
            <div className="pt-4">
              <span className="text-2xl font-serif text-cyan-600 font-normal">83% faster</span>
              <span className="text-xs text-zinc-500 ml-2">document prep vs. manual</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-zinc-50/50 border border-zinc-200 p-8 rounded-2xl space-y-4">
            <div className="h-10 w-10 bg-white border border-zinc-200 rounded-xl flex items-center justify-center text-amber-600 shadow-sm">
              <Zap className="h-5 w-5" />
            </div>
            <h4 className="text-lg font-medium text-zinc-900">Real-time status. Zero inbox digging.</h4>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Know exactly where every document stands — who has opened it, who is reviewing, who has signed. Automatic reminders nudge signers without embarrassing you.
            </p>
            <div className="pt-4">
              <span className="text-2xl font-serif text-cyan-600 font-normal">&lt; 4 min</span>
              <span className="text-xs text-zinc-500 ml-2">median time-to-sign across all docs</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PRICING SECTION */}
      <section id="pricing" className="px-6 lg:px-16 py-20 max-w-7xl mx-auto space-y-12 border-t border-zinc-200">
        <div className="text-center space-y-4 max-w-md mx-auto">
          <span className="px-2.5 py-1 rounded-md bg-zinc-100 text-[11px] text-cyan-700 border border-zinc-200 font-mono">Pricing</span>
          <h2 className="text-4xl font-normal text-zinc-900 font-serif tracking-tight">Transparent pricing. No surprises.</h2>
          <p className="text-zinc-500 text-sm">Pay for what you use. Cancel anytime.</p>
          
          {/* Toggle Switch */}
          <div className="inline-flex items-center p-1 bg-zinc-100 rounded-xl border border-zinc-200 text-xs text-zinc-600 font-medium">
            <button className="px-3 py-1.5 rounded-lg transition">Monthly</button>
            <button className="px-3 py-1.5 bg-white border border-zinc-200 text-zinc-900 rounded-lg transition flex items-center gap-1.5 shadow-sm">
              Annual <span className="text-[10px] bg-cyan-50 text-cyan-700 px-1 py-0.2 rounded-md">-25%</span>
            </button>
          </div>
        </div>

        {/* Pricing Tiers Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          {/* Tier 1 */}
          <div className="bg-white border border-zinc-200 p-8 rounded-2xl flex flex-col justify-between space-y-6 shadow-sm">
            <div className="space-y-4">
              <div>
                <h4 className="text-3xl font-serif font-normal text-zinc-900">$5<span className="text-xs font-sans text-zinc-500">/mo</span></h4>
                <p className="text-xs text-zinc-500 mt-2">For individuals and freelancers with occasional signing needs.</p>
              </div>
              <button className="w-full border border-zinc-200 hover:bg-zinc-50 text-zinc-900 text-xs font-semibold py-2.5 rounded-xl transition">
                Start free
              </button>
            </div>
            <ul className="space-y-3 border-t border-zinc-100 pt-6 text-xs text-zinc-600">
              {["3 documents/month", "1 sender", "Basic audit trail", "Email support", "Cosign branding on docs"].map((feat, i) => (
                <li key={i} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-cyan-600" /> {feat}
                </li>
              ))}
            </ul>
          </div>

          {/* Tier 2 (Highlighted) */}
          <div className="bg-white border-2 border-cyan-500 p-8 rounded-2xl flex flex-col justify-between space-y-6 relative shadow-xl shadow-cyan-500/10">
            <div className="space-y-4">
              <div>
                <h4 className="text-3xl font-serif font-normal text-zinc-900">$14<span className="text-xs font-sans text-zinc-500">/mo</span></h4>
                <p className="text-xs text-zinc-500 mt-2">For growing teams closing deals and managing contracts at volume.</p>
              </div>
              <button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white text-xs font-semibold py-2.5 rounded-xl transition shadow-md shadow-cyan-500/10">
                Start 14-day trial
              </button>
            </div>
            <ul className="space-y-3 border-t border-zinc-100 pt-6 text-xs text-zinc-600">
              {["Unlimited documents", "Up to 5 senders", "Full audit trail & certificates", "Custom branding", "Template library (80+ templates)", "Slack & CRM integrations", "Priority email + chat support"].map((feat, i) => (
                <li key={i} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-cyan-600" /> {feat}
                </li>
              ))}
            </ul>
          </div>

          {/* Tier 3 */}
          <div className="bg-white border border-zinc-200 p-8 rounded-2xl flex flex-col justify-between space-y-6 shadow-sm">
            <div className="space-y-4">
              <div>
                <h4 className="text-3xl font-serif font-normal text-zinc-900">Custom</h4>
                <p className="text-xs text-zinc-500 mt-2">For large organizations with compliance, SSO, and API requirements.</p>
              </div>
              <button className="w-full border border-zinc-200 hover:bg-zinc-50 text-zinc-900 text-xs font-semibold py-2.5 rounded-xl transition">
                Contact sales
              </button>
            </div>
            <ul className="space-y-3 border-t border-zinc-100 pt-6 text-xs text-zinc-600">
              {["Unlimited everything", "SSO / SAML", "Advanced compliance (SOC 2, HIPAA)", "Custom workflows & API access", "Dedicated success manager", "SLA guarantees", "Custom pricing"].map((feat, i) => (
                <li key={i} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-cyan-600" /> {feat}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CTA CONVERSION BANNER */}
      <section className="px-6 py-24 max-w-4xl mx-auto text-center space-y-6 relative overflow-hidden">
        <h2 className="text-4xl md:text-5xl font-normal text-zinc-900 font-serif tracking-tight">
          Your first 3 signatures <span className="italic text-cyan-600 font-serif">are on us.</span>
        </h2>
        <p className="text-zinc-500 text-sm max-w-md mx-auto">
          No contracts. No credit card. No setup fee. Start closing faster in the next 5 minutes.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-4 max-w-md mx-auto justify-center">
          <input 
            type="email" 
            placeholder="you@company.com" 
            className="bg-zinc-50 border border-zinc-200 focus:border-cyan-500 focus:bg-white focus:ring-1 focus:ring-cyan-500 rounded-xl px-4 py-3 text-sm text-zinc-900 outline-none transition w-full sm:max-w-xs"
          />
          <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold text-sm px-6 py-3 rounded-xl transition whitespace-nowrap shadow-md shadow-cyan-500/10">
            Create free account →
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-[11px] text-zinc-500 pt-4">
          <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5 text-cyan-600" /> No credit card required</span>
          <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5 text-cyan-600" /> SOC 2 Type II certified</span>
          <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5 text-cyan-600" /> Cancel anytime</span>
        </div>
      </section>

    </div>
  );
}