"use client";

import { useEffect, useState } from "react";
import { ThumbsUp, ThumbsDown, Loader2, MessageSquare, ShieldCheck } from "lucide-react";

export default function ReviewDashboard() {
  const [sentences, setSentences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [votingId, setVotingId] = useState<string | null>(null);

  const fetchPending = async () => {
    try {
      const res = await fetch("/api/sentences/pending");
      const data = await res.json();
      setSentences(data);
    } catch (error) {
      console.error("Failed to load sentences");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const handleVote = async (sentenceId: string, vote: number) => {
    setVotingId(sentenceId);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sentenceId, vote }),
      });

      if (res.ok) {
        // Remove the sentence from the list once voted on
        setSentences((prev) => prev.filter((s: any) => s._id !== sentenceId));
      } else {
        const err = await res.json();
        alert(err.error);
      }
    } catch (error) {
      alert("Error submitting review");
    } finally {
      setVotingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8FAFC] py-12 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Peer Validation</h1>
            <p className="text-slate-500 mt-1">Review community contributions to ensure data quality.</p>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
            <ShieldCheck className="text-emerald-500" size={18} />
            <span className="text-sm font-semibold text-slate-700">Trust Score: 100%</span>
          </div>
        </div>

        {/* Content List */}
        <div className="space-y-4">
          {sentences.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
              <p className="text-slate-400">No pending sentences to review. Check back later!</p>
            </div>
          ) : (
            sentences.map((sentence: any) => (
              <div 
                key={sentence._id} 
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 transition-hover hover:shadow-md"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-slate-100 text-[10px] font-bold text-slate-500 uppercase rounded">
                      {sentence.type}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      ID: ...{sentence._id.slice(-6)}
                    </span>
                  </div>
                  <p className="text-xl font-medium text-slate-800 leading-relaxed">
                    "{sentence.content}"
                  </p>
                </div>

                <div className="flex items-center gap-3 border-t md:border-t-0 pt-4 md:pt-0">
                  <button
                    disabled={votingId === sentence._id}
                    onClick={() => handleVote(sentence._id, 1)}
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-xl font-bold transition active:scale-95 disabled:opacity-50"
                  >
                    <ThumbsUp size={18} />
                    <span>Approve</span>
                  </button>
                  <button
                    disabled={votingId === sentence._id}
                    onClick={() => handleVote(sentence._id, -1)}
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-xl font-bold transition active:scale-95 disabled:opacity-50"
                  >
                    <ThumbsDown size={18} />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}