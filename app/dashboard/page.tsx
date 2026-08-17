"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  FileText, 
  Plus, 
  Copy, 
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  Loader2,
  Users
} from "lucide-react";

interface Recipient {
  name: string;
  email: string;
  status: "pending" | "signed";
}

interface DocumentItem {
  _id: string;
  title: string;
  status: "draft" | "in_progress" | "completed";
  recipients: Recipient[];
  createdAt: string;
}

export default function DashboardPage() {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDocs() {
      try {
        const res = await fetch("/api/documents");
        const data = await res.json();
        if (res.ok) {
          setDocuments(data.documents || []);
        }
      } catch (err) {
        console.error("Failed to load documents", err);
      } finally {
        setLoading(false);
      }
    }
    fetchDocs();
  }, []);

  const copySigningLink = (docId: string) => {
    const link = `${window.location.origin}/sign/${docId}`;
    navigator.clipboard.writeText(link);
    setCopiedId(docId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <main className="p-8 max-w-6xl mx-auto w-full">

      {/* Main Content */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-sky-500" />
        </div>
      ) : documents.length === 0 ? (
        <div className="border border-dashed border-slate-300 rounded-2xl p-12 text-center bg-white space-y-4 shadow-sm">
          <div className="w-12 h-12 bg-sky-50 rounded-full flex items-center justify-center mx-auto text-sky-500">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-slate-900">No documents sent yet</h3>
            <p className="text-sm text-slate-500">Upload your first PDF to collect e-signatures.</p>
          </div>
          <Link
            href="/dashboard/send"
            className="inline-flex items-center gap-2 px-4 py-2 bg-sky-500 hover:bg-sky-600 text-xs font-semibold rounded-lg text-white shadow-md shadow-sky-500/20 transition-all"
          >
            <Plus className="w-3.5 h-3.5" /> Start First Workflow
          </Link>
        </div>
      ) : (
        <div className="border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500 uppercase tracking-wider">
                <th className="py-4 px-6">Document</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">Signers</th>
                <th className="py-4 px-6">Created</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {documents.map((doc) => {
                const signedCount = doc.recipients.filter(
                  (r) => r.status === "signed"
                ).length;
                const totalCount = doc.recipients.length;

                return (
                  <tr key={doc._id} className="hover:bg-slate-50/80 transition-colors">
                    {/* Document Title */}
                    <td className="py-4 px-6 font-medium text-slate-900 flex items-center gap-3">
                      <FileText className="w-5 h-5 text-sky-500 shrink-0" />
                      <span className="truncate max-w-xs">{doc.title}</span>
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-6">
                      {doc.status === "completed" ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600 border border-emerald-200">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-600 border border-amber-200">
                          <Clock className="w-3.5 h-3.5" /> In Progress
                        </span>
                      )}
                    </td>

                    {/* Signer Progress */}
                    <td className="py-4 px-6 text-slate-500 text-xs">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-slate-400" />
                        <span>
                          {signedCount} of {totalCount} signed
                        </span>
                      </div>
                    </td>

                    {/* Date */}
                    <td className="py-4 px-6 text-slate-400 text-xs">
                      {new Date(doc.createdAt).toLocaleDateString()}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => copySigningLink(doc._id)}
                          className="px-3 py-1.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg text-slate-600 hover:text-slate-900 text-xs font-medium flex items-center gap-1.5 shadow-sm transition-all"
                          title="Copy Signing Link"
                        >
                          {copiedId === doc._id ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                              <span className="text-emerald-600 font-semibold">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Link</span>
                            </>
                          )}
                        </button>
                        
                        <Link
                          href={`/sign/${doc._id}`}
                          target="_blank"
                          className="px-3 py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-600 border border-sky-200 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all"
                        >
                          <ExternalLink className="w-3.5 h-3.5" /> Open
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}