"use client";

import { useEffect, useState } from "react";
import { Loader2, Calendar, ChevronRight } from "lucide-react";

export default function MyContributions() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/my-contributions")
      .then((res) => res.json())
      .then((json) => {
        if (json.success) setItems(json.data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="flex h-96 items-center justify-center"><Loader2 className="animate-spin" /></div>;

  return (
    <main className="min-h-screen bg-[#F8FAFC] py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900">Your Contributions</h1>
        </header>

        <div className="space-y-4">
          {items.map((item: any) => (
            <div key={item._id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-600 uppercase">
                    {item.sentence?.type || "sentence"}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-600 uppercase">
                    {item.sentence?.status || "pending"}
                  </span>
                </div>
                
                {/* FIXED: Changed from sentenceId.content to sentence.content */}
                <p className="text-lg text-slate-800 font-medium">
                  "{item.sentence?.content || "Text not found"}"
                </p>
                
                <div className="mt-3 flex items-center gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar size={14}/> 
                    {/* FIXED: Using createdAt from the item */}
                    {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "No Date"}
                  </span>
                </div>
              </div>
              <ChevronRight className="text-slate-300" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}