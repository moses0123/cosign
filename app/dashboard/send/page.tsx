"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Upload, 
  Users, 
  PenTool, 
  FileCheck, 
  Loader2, 
  Trash2, 
  CheckCircle2, 
  Calendar, 
  Type,
  MousePointer
} from "lucide-react";

interface PlacedField {
  id: string;
  type: "signature" | "date" | "text";
  recipientEmail: string;
  x: number;
  y: number;
}

export default function SendDocumentPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const pdfContainerRef = useRef<HTMLDivElement | null>(null);

  // Step 1 vs Step 2
  const [step, setStep] = useState<1 | 2>(1);

  // Form Data
  const [title, setTitle] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [pdfBase64, setPdfBase64] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");

  // Step 2 Field Placement State
  const [fields, setFields] = useState<PlacedField[]>([]);
  // Tool Modes: "select" (for scrolling/interacting) vs field placement tools
  const [activeTool, setActiveTool] = useState<"select" | "signature" | "date" | "text">("signature");
  const [loading, setLoading] = useState(false);

  // Handle PDF Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please upload a valid PDF file.");
      return;
    }

    setFileName(file.name);
    if (!title) {
      setTitle(file.name.replace(".pdf", ""));
    }

    const reader = new FileReader();
    reader.onload = () => {
      setPdfBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !pdfBase64 || !recipientName || !recipientEmail) {
      alert("Please complete all fields and upload a PDF.");
      return;
    }
    setStep(2);
  };

  // Handle Placing Field on Click
  const handlePdfClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // If in select mode, don't place fields
    if (activeTool === "select") return;
    if (!pdfContainerRef.current) return;

    const rect = pdfContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - 60;
    const y = e.clientY - rect.top - 18;

    const newField: PlacedField = {
      id: Date.now().toString(),
      type: activeTool,
      recipientEmail: recipientEmail,
      x: Math.max(10, x),
      y: Math.max(10, y),
    };

    setFields([...fields, newField]);
  };

  const removeField = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFields(fields.filter((f) => f.id !== id));
  };

  const handleFinalSubmit = async () => {
    if (fields.length === 0) {
      alert("Please place at least one signature/date field on the document.");
      return;
    }

    setLoading(true);

    try {
      const docPayload = {
        title,
        ownerEmail: "owner@cosign.app",
        pdfData: pdfBase64,
        recipients: [
          {
            name: recipientName,
            email: recipientEmail,
            status: "pending",
          },
        ],
        fields: fields.map(({ type, recipientEmail, x, y }) => ({
          type,
          recipientEmail,
          x,
          y,
        })),
      };

      const res = await fetch("/api/documents/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(docPayload),
      });

      if (res.ok) {
        router.push("/dashboard");
      } else {
        const errorData = await res.json();
        alert(errorData.error || "Failed to save document.");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred while creating the document.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col h-screen overflow-hidden">
      {/* Top Navigation */}
      <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shadow-sm shrink-0 z-30">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-sm text-slate-600 hover:text-sky-600 font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
        <div className="flex items-center gap-2 text-sm font-semibold">
          <span className={step === 1 ? "text-sky-600" : "text-slate-400"}>1. Setup</span>
          <span className="text-slate-300">/</span>
          <span className={step === 2 ? "text-sky-600" : "text-slate-400"}>2. Place Fields</span>
        </div>
        <div className="w-24"></div>
      </header>

      {/* STEP 1: UPLOAD & SETUP */}
      {step === 1 && (
        <main className="max-w-3xl mx-auto py-12 px-6 w-full flex-1 overflow-y-auto">
          <form onSubmit={handleNextStep} className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-xl font-bold text-slate-900">Document Setup</h2>
              <p className="text-sm text-slate-500">
                Upload your agreement PDF and assign signer details.
              </p>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Document Title</label>
              <input
                type="text"
                placeholder="e.g. Service Agreement 2026"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all text-sm"
              />
            </div>

            {/* Upload PDF */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Upload PDF</label>
              <input
                type="file"
                ref={fileInputRef}
                accept="application/pdf"
                onChange={handleFileUpload}
                className="hidden"
              />

              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-sky-200 hover:border-sky-400 bg-sky-50/50 hover:bg-sky-50 rounded-2xl p-8 text-center cursor-pointer transition-all group"
              >
                {fileName ? (
                  <div className="flex items-center justify-center gap-2 text-sky-600 font-medium">
                    <FileCheck className="w-6 h-6" />
                    <span>{fileName}</span>
                  </div>
                ) : (
                  <>
                    <Upload className="w-10 h-10 text-sky-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                    <p className="text-sm font-medium text-slate-700">Click to upload your PDF file</p>
                    <p className="text-xs text-slate-400 mt-1">Accepts .PDF format</p>
                  </>
                )}
              </div>
            </div>

            {/* Recipient Details */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <Users className="w-4 h-4 text-sky-500" /> Signer Details
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Signer Name"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  required
                  className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all text-sm"
                />
                <input
                  type="email"
                  placeholder="Signer Email"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  required
                  className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-sky-500 hover:bg-sky-600 text-white font-medium text-sm rounded-xl shadow-md shadow-sky-500/20 flex items-center justify-center gap-2 transition-all"
            >
              <PenTool className="w-4 h-4" /> Next: Place Fields
            </button>
          </form>
        </main>
      )}

      {/* STEP 2: FIELD PLACEMENT & SCROLL CANVAS */}
      {step === 2 && (
        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar Tools */}
          <aside className="w-72 bg-white border-r border-slate-200 p-6 flex flex-col justify-between shrink-0 z-20">
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Add Fields</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Select a tool, then click anywhere on the document to place it.
                </p>
              </div>

              {/* Tools Selector */}
              <div className="space-y-2">
                <button
                  onClick={() => setActiveTool("select")}
                  className={`w-full p-3 rounded-xl border text-left flex items-center gap-3 text-xs font-semibold transition-all ${
                    activeTool === "select"
                      ? "bg-slate-800 border-slate-800 text-white shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <MousePointer className="w-4 h-4" /> Scroll / Select Mode
                </button>

                <div className="pt-2 border-t border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Field Stamp Tools</p>
                  <div className="space-y-2">
                    <button
                      onClick={() => setActiveTool("signature")}
                      className={`w-full p-3 rounded-xl border text-left flex items-center gap-3 text-xs font-semibold transition-all ${
                        activeTool === "signature"
                          ? "bg-sky-50 border-sky-500 text-sky-600 shadow-sm"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <PenTool className="w-4 h-4" /> Signature Field
                    </button>
                    <button
                      onClick={() => setActiveTool("date")}
                      className={`w-full p-3 rounded-xl border text-left flex items-center gap-3 text-xs font-semibold transition-all ${
                        activeTool === "date"
                          ? "bg-sky-50 border-sky-500 text-sky-600 shadow-sm"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <Calendar className="w-4 h-4" /> Date Signed
                    </button>
                    <button
                      onClick={() => setActiveTool("text")}
                      className={`w-full p-3 rounded-xl border text-left flex items-center gap-3 text-xs font-semibold transition-all ${
                        activeTool === "text"
                          ? "bg-sky-50 border-sky-500 text-sky-600 shadow-sm"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <Type className="w-4 h-4" /> Text Input
                    </button>
                  </div>
                </div>
              </div>

              {/* Signer Info */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Assigned Signer</span>
                <p className="text-xs font-semibold text-slate-800 truncate">{recipientName}</p>
                <p className="text-[11px] text-slate-500 truncate">{recipientEmail}</p>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="space-y-2">
              <button
                onClick={() => setStep(1)}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-xl transition-all"
              >
                Back to Details
              </button>
              <button
                onClick={handleFinalSubmit}
                disabled={loading}
                className="w-full py-3 bg-sky-500 hover:bg-sky-600 text-white font-medium text-xs rounded-xl shadow-md shadow-sky-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" /> Send Agreement
                  </>
                )}
              </button>
            </div>
          </aside>

          {/* SCROLLABLE PDF WORKSPACE */}
          <main className="flex-1 bg-slate-200 p-8 overflow-y-auto flex justify-center">
            <div
              ref={pdfContainerRef}
              onClick={handlePdfClick}
              className={`relative bg-white border border-slate-300 rounded-xl shadow-2xl w-[750px] min-h-[1100px] my-auto ${
                activeTool === "select" ? "cursor-default" : "cursor-crosshair"
              }`}
            >
              {/* PDF Preview Layer */}
              {pdfBase64 && (
                <object
                  data={pdfBase64}
                  type="application/pdf"
                  className="w-full h-[1100px] rounded-xl border-none pointer-events-none"
                >
                  <iframe src={pdfBase64} className="w-full h-[1100px] pointer-events-none" title="PDF" />
                </object>
              )}

              {/* Placed Field Overlay Icons */}
              {fields.map((field) => (
                <div
                  key={field.id}
                  style={{ top: `${field.y}px`, left: `${field.x}px` }}
                  className="absolute z-20 px-3 py-1.5 bg-sky-500 text-white rounded-lg shadow-lg border border-sky-400 flex items-center gap-2 text-xs font-semibold select-none"
                  onClick={(e) => e.stopPropagation()}
                >
                  <PenTool className="w-3.5 h-3.5" />
                  <span className="capitalize">{field.type}</span>
                  <button
                    onClick={(e) => removeField(field.id, e)}
                    className="p-1 hover:bg-sky-600 rounded text-white/80 hover:text-white transition-colors ml-1"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </main>
        </div>
      )}
    </div>
  );
}