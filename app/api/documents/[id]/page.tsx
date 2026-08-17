"use client";

import { useEffect, useState, useRef, use } from "react";
import { CheckCircle2, Eraser, PenTool, Loader2 } from "lucide-react";

interface Field {
  _id: string;
  type: "signature" | "date" | "text";
  recipientEmail: string;
  x: number;
  y: number;
  value?: string;
}

interface DocData {
  _id: string;
  title: string;
  pdfData: string;
  fields: Field[];
  status: string;
}

export default function SignDocumentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [doc, setDoc] = useState<DocData | null>(null);
  const [signerEmail, setSignerEmail] = useState("");
  const [fieldValues, setFieldValues] = useState<{ [key: string]: string }>({});
  const [activeFieldId, setActiveFieldId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Canvas drawing state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    async function loadDoc() {
      try {
        const res = await fetch(`/api/documents/${id}`);
        const data = await res.json();
        if (res.ok) {
          setDoc(data.document);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadDoc();
  }, [id]);

  // Canvas Handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    setIsDrawing(true);
    ctx.beginPath();
    ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const saveSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas || !activeFieldId) return;
    const dataUrl = canvas.toDataURL();
    setFieldValues((prev) => ({ ...prev, [activeFieldId]: dataUrl }));
    setActiveFieldId(null);
  };

  const handleSubmit = async () => {
    if (!signerEmail) {
      alert("Please enter your email address to confirm identity.");
      return;
    }

    setSubmitting(true);
    try {
      const signatures = Object.entries(fieldValues).map(([fieldId, value]) => ({
        fieldId,
        value,
      }));

      const res = await fetch(`/api/documents/${id}/sign`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipientEmail: signerEmail, signatures }),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        const err = await res.json();
        alert(err.error || "Failed to submit document");
      }
    } catch (err) {
      console.error(err);
      alert("An unexpected error occurred.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-white">
        <Loader2 className="w-8 h-8 animate-spin text-sky-500" />
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-white p-4">
        <div className="max-w-md w-full text-center space-y-4 bg-zinc-900 border border-zinc-800 p-8 rounded-2xl">
          <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
          <h1 className="text-2xl font-bold">Document Signed!</h1>
          <p className="text-zinc-400 text-sm">
            Thank you. Your signed copy has been recorded and submitted.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Top Header */}
      <header className="h-16 border-b border-zinc-800 bg-zinc-900 px-6 flex items-center justify-between">
        <div>
          <h1 className="font-semibold text-lg">{doc?.title || "Sign Document"}</h1>
          <p className="text-xs text-zinc-400">Review & Apply Your Signature</p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="email"
            placeholder="Your email address"
            value={signerEmail}
            onChange={(e) => setSignerEmail(e.target.value)}
            className="px-3 py-1.5 text-sm bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-sky-500"
          />
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-sm font-medium rounded-lg flex items-center gap-2 disabled:opacity-50"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            Complete Signing
          </button>
        </div>
      </header>

      {/* Main Canvas Area */}
      <main className="flex-1 p-8 flex justify-center overflow-auto bg-zinc-950">
        <div className="relative bg-zinc-900 border border-zinc-800 rounded-xl w-[700px] h-[900px] shadow-2xl overflow-hidden">
          {doc?.pdfData ? (
            <iframe
              src={doc.pdfData}
              className="w-full h-full border-none pointer-events-none"
              title="PDF View"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-zinc-500">
              PDF Preview Layer
            </div>
          )}

          {/* Interactive Fields Overlay */}
          {doc?.fields.map((field) => (
            <div
              key={field._id}
              style={{ top: `${field.y}px`, left: `${field.x}px` }}
              className="absolute z-10"
            >
              {field.type === "signature" ? (
                <button
                  onClick={() => setActiveFieldId(field._id)}
                  className="w-44 h-14 border-2 border-dashed border-sky-500 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 rounded-lg flex items-center justify-center text-xs font-semibold overflow-hidden transition-all"
                >
                  {fieldValues[field._id] ? (
                    <img
                      src={fieldValues[field._id]}
                      alt="Signature"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <span className="flex items-center gap-1.5">
                      <PenTool className="w-4 h-4" /> Click to Sign
                    </span>
                  )}
                </button>
              ) : (
                <input
                  type={field.type === "date" ? "date" : "text"}
                  placeholder={field.type}
                  value={fieldValues[field._id] || ""}
                  onChange={(e) =>
                    setFieldValues({ ...fieldValues, [field._id]: e.target.value })
                  }
                  className="px-2 py-1 bg-zinc-800 border border-sky-500 text-xs text-white rounded"
                />
              )}
            </div>
          ))}
        </div>
      </main>

      {/* Signature Modal */}
      {activeFieldId && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-[480px] space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <PenTool className="w-5 h-5 text-sky-400" /> Draw Your Signature
            </h3>
            
            <div className="border border-zinc-700 rounded-xl bg-white overflow-hidden">
              <canvas
                ref={canvasRef}
                width={430}
                height={180}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                className="cursor-crosshair w-full h-[180px]"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={clearCanvas}
                className="px-3 py-1.5 text-xs text-zinc-400 hover:text-white flex items-center gap-1"
              >
                <Eraser className="w-3.5 h-3.5" /> Clear
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveFieldId(null)}
                  className="px-4 py-1.5 text-xs text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  onClick={saveSignature}
                  className="px-4 py-1.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium rounded-lg"
                >
                  Adopt & Sign
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}