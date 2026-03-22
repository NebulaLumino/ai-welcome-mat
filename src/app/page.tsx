"use client";

import { useState } from "react";

const CONTENT_TYPES = ["Ebook", "Webinar", "Template", "Toolkit", "Checklist", "Mini-Course", "Case Study"];
const TARGET_AUDIENCES = ["Small business owners", "Marketing managers", "Startup founders", "Sales teams", "Enterprise executives", "Freelancers", "Developers"];
const CONVERSION_GOALS = ["Get email subscribers", "Book a demo", "Start free trial", "Download resource", "Register for event"];
const INCENTIVE_TYPES = ["Free download", "Exclusive guide", "Step-by-step template", "Limited-time offer", "Members-only access", "Early bird access"];

function renderMarkdown(text: string) {
  return text.split("\n").map((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("## ")) return <h2 key={i} className="text-xl font-bold text-white mt-7 mb-3">{trimmed.replace("## ","")}</h2>;
    if (trimmed.startsWith("### ")) return <h3 key={i} className="text-base font-bold text-amber-300 mt-4 mb-2">{trimmed.replace("### ","")}</h3>;
    if (trimmed.startsWith("- ")) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1 list-disc">{trimmed.replace("- ","")}</li>;
    if (/^\d+\.\s/.test(trimmed)) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1">{trimmed.replace(/^\d+\.\s/,"")}</li>;
    if (trimmed === "") return <div key={i} className="h-2" />;
    return <p key={i} className="text-slate-300 text-sm leading-relaxed mb-1">{trimmed}</p>;
  });
}

export default function Home() {
  const [contentType, setContentType] = useState(CONTENT_TYPES[0]);
  const [contentTopic, setContentTopic] = useState("");
  const [targetAudience, setTargetAudience] = useState(TARGET_AUDIENCES[0]);
  const [conversionGoal, setConversionGoal] = useState(CONVERSION_GOALS[0]);
  const [incentiveType, setIncentiveType] = useState(INCENTIVE_TYPES[0]);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const generate = async () => {
    if (!contentTopic.trim()) { setError("Please enter your content topic."); return; }
    setLoading(true);
    setError("");
    setResult("");
    setDone(false);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contentType, contentTopic, targetAudience, conversionGoal, incentiveType }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Generation failed."); return; }
      setResult(data.result);
      setDone(true);
    } catch { setError("Failed to connect."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
      <header className="border-b border-white/10 sticky top-0 z-10 bg-slate-950/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">🚪</span>
          <div>
            <h1 className="text-xl font-bold text-white">AI Welcome Mat Generator</h1>
            <p className="text-xs text-slate-400">Gated content overlays · Lead capture · DeepSeek</p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Turn Visitors Into Leads 🚪</h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto mt-1">Generate high-converting welcome mat overlays and gated content strategies for your digital assets.</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
          <div>
            <label className="text-white font-semibold text-sm block mb-2">📄 Content Topic / Title *</label>
            <textarea value={contentTopic} onChange={(e) => setContentTopic(e.target.value)} rows={3}
              placeholder="e.g. The Ultimate Guide to B2B Content Marketing in 2025..."
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold text-sm block mb-2">📦 Content Type</label>
              <select value={contentType} onChange={(e) => setContentType(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400">
                {CONTENT_TYPES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🎯 Conversion Goal</label>
              <select value={conversionGoal} onChange={(e) => setConversionGoal(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400">
                {CONVERSION_GOALS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold text-sm block mb-2">👥 Target Audience</label>
              <select value={targetAudience} onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400">
                {TARGET_AUDIENCES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🎁 Incentive Type</label>
              <select value={incentiveType} onChange={(e) => setIncentiveType(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400">
                {INCENTIVE_TYPES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <button onClick={generate} disabled={loading}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2">
            {loading ? <><span className="animate-spin text-xl">⚙️</span> Generating welcome mat strategy...</> : <><span>🚪</span> Generate Welcome Mat Strategy</>}
          </button>
        </div>

        {error && <div className="bg-red-500/20 border border-red-500/40 rounded-xl px-5 py-3 text-red-300 text-sm">{error}</div>}

        {done && result && (
          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-indigo-500/10 border-b border-indigo-500/20">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🚪</span>
                <p className="text-indigo-300 font-bold text-sm">Welcome Mat Strategy</p>
              </div>
              <button onClick={() => navigator.clipboard?.writeText(result)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-xs border border-white/10 transition-all">
                📋 Copy All
              </button>
            </div>
            <div className="px-6 py-5">
              {renderMarkdown(result)}
            </div>
          </div>
        )}

        <p className="text-center text-xs text-slate-600">AI Welcome Mat Generator · DeepSeek · {new Date().getFullYear()}</p>
      </div>
    </main>
  );
}
