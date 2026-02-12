"use client";

import { useState } from "react";
import { CheckCircle, AlertCircle, Send, Loader2 } from "lucide-react";

export default function ContributePage() {
  const [text, setText] = useState("");
  const [type, setType] = useState("general");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | null; msg: string }>({
    type: null,
    msg: "",
  });

  // 1. Fixed: handleSubmit must be defined as a function
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, msg: "" });

    try {
      // 2. Fixed: Only ONE fetch call inside the try block
      const res = await fetch("/api/sentences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          content: text,       // Matches your backend 'content' key
          langScriptId: "65a000000000000000000001", // Replace with a real Mongo ID from your DB
          type: type 
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({ 
          type: "success", 
          msg: "Contribution received! Thank you for helping improve the dataset." 
        });
        setText("");
      } else {
        setStatus({ 
          type: "error", 
          msg: data.error || "Something went wrong. Please try again." 
        });
      }
    } catch (err) {
      setStatus({ 
        type: "error", 
        msg: "Server connection failed. Check your internet." 
      });
    } finally {
      setLoading(false);
    }
  };

  // 3. Fixed: Ensured the return statement wraps the entire JSX
  return (
    <main className="min-h-screen bg-[#F8FAFC] flex flex-col items-center px-4 py-12 md:py-20">
      <div className="w-full max-w-2xl">
        
        {/* Header Section */}
        <header className="mb-12 text-center">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-blue-600 uppercase bg-blue-50 rounded-full">
            Dataset Engine
          </span>
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">
            Contribute a Sentence
          </h1>
          <p className="mt-3 text-slate-500 max-w-md mx-auto">
            Help us build high-quality multilingual datasets by providing natural, real-world examples.
          </p>
        </header>

        {/* Status Messages */}
        {status.type && (
          <div className={`mb-6 p-4 rounded-xl flex items-start gap-3 border ${
            status.type === "success"
              ? "bg-emerald-50 border-emerald-100 text-emerald-800"
              : "bg-rose-50 border-rose-100 text-rose-800"
          }`}>
            {status.type === "success" ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
            <p className="text-sm font-medium">{status.msg}</p>
          </div>
        )}

        {/* Main Card */}
        <div className="bg-white border border-slate-200 rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8 md:p-10 space-y-8">

            {/* Input Group */}
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <label className="text-sm font-semibold text-slate-700">
                  Sentence Content
                </label>
                <span className={`text-[10px] font-medium ${text.length > 200 ? 'text-amber-500' : 'text-slate-400'}`}>
                  {text.length} characters
                </span>
              </div>
              <textarea
                required
                rows={4}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="e.g., The quick brown fox jumps over the lazy dog."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50
                           px-5 py-4 text-slate-900 text-base placeholder:text-slate-400
                           focus:outline-none focus:ring-4 focus:ring-blue-500/10
                           focus:border-blue-500 focus:bg-white
                           transition-all duration-200 resize-none"
              />
            </div>

            {/* Controls Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Classification
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50
                             px-4 py-3 text-sm text-slate-900 font-medium
                             focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500
                             cursor-pointer transition-all"
                >
                  <option value="general">General Context</option>
                  <option value="formal">Formal / Professional</option>
                  <option value="informal">Informal / Slang</option>
                </select>
              </div>

              <div className="pt-7">
                <button
                  type="submit"
                  disabled={loading || !text.trim()}
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 
                             hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl 
                             text-sm font-bold tracking-wide shadow-lg shadow-blue-200
                             transition-all duration-200 active:scale-[0.98] 
                             disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <Loader2 className="animate-spin" size={18} />
                  ) : (
                    <>
                      <span>Submit Contribution</span>
                      <Send size={16} />
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Footer Hint */}
          <div className="bg-slate-50 border-t border-slate-100 px-10 py-4">
            <p className="text-[11px] text-slate-400 text-center uppercase tracking-widest font-semibold">
              Anonymous contribution mode • Review expected within 24h
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}