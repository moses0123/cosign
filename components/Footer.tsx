import Link from "next/link";
import { ShieldCheck, FileText, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-6 mt-auto text-slate-500 text-xs">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand & Copyright */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-sky-500 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-sm shadow-sky-500/20">
            C
          </div>
          <span className="font-semibold text-slate-800">Cosign</span>
          <span className="text-slate-300">|</span>
          <span>© {new Date().getFullYear()} Cosign Inc. All rights reserved.</span>
        </div>

        {/* Feature Badges & Quick Links */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5 text-slate-500">
            <ShieldCheck className="w-4 h-4 text-sky-500" />
            <span>256-Bit Encrypted Audit Trail</span>
          </div>
          <Link 
            href="#" 
            className="hover:text-sky-600 transition-colors font-medium"
          >
            Terms
          </Link>
          <Link 
            href="#" 
            className="hover:text-sky-600 transition-colors font-medium"
          >
            Privacy
          </Link>
          <Link 
            href="#" 
            className="hover:text-sky-600 transition-colors font-medium flex items-center gap-1"
          >
            <FileText className="w-3.5 h-3.5 text-slate-400" /> Compliance
          </Link>
        </div>
      </div>
    </footer>
  );
}