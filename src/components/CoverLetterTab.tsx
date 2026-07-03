import React, { useState } from "react";
import { FileText, Copy, Check, Sparkles, RefreshCw, Send, Loader } from "lucide-react";
import { CoverLetter } from "../types";

interface CoverLetterTabProps {
  data: CoverLetter;
  jobTitle: string;
  jobDescription?: string;
  onUpdateCoverLetter: (newText: string) => void;
}

export default function CoverLetterTab({
  data,
  jobTitle,
  jobDescription = "",
  onUpdateCoverLetter,
}: CoverLetterTabProps) {
  const { coverLetter } = data;

  const [copied, setCopied] = useState(false);
  const [refinePrompt, setRefinePrompt] = useState("");
  const [isRefining, setIsRefining] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleCopy = () => {
    navigator.clipboard.writeText(coverLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRefine = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!refinePrompt.trim()) return;

    setIsRefining(true);
    setErrorMsg("");

    try {
      const response = await fetch("/api/cover-letter/refine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentCoverLetter: coverLetter,
          refinementPrompt: refinePrompt.trim(),
          jobTitle,
          jobDescription,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to refine cover letter. Please try again.");
      }

      const result = await response.json();
      if (result.refinedCoverLetter) {
        onUpdateCoverLetter(result.refinedCoverLetter);
        setRefinePrompt("");
      } else {
        throw new Error("Invalid response format.");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred during refinement.");
    } finally {
      setIsRefining(false);
    }
  };

  return (
    <div id="cover-letter-panel" className="space-y-6 animate-fade-in">
      {/* Intro Header */}
      <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 backdrop-blur-md">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-1.5 font-display">
            <FileText className="w-5 h-5 text-indigo-400" />
            Tailored Cover Letter Assistant
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Review your tailored letter or prompt the AI to rewrite specific paragraphs below.
          </p>
        </div>

        {/* Copy Button */}
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg border border-white/10 transition shadow-lg cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Copied to Clipboard!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-slate-300" />
              <span>Copy Full Letter</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cover Letter Paper Mock (Left 2 cols) */}
        <div className="lg:col-span-2">
          <div className="bg-[#0c0e14] border border-white/10 shadow-xl rounded-2xl overflow-hidden">
            {/* Header / Binder Line */}
            <div className="bg-white/5 border-b border-white/10 px-6 py-3.5 flex justify-between items-center text-xs text-slate-400 font-semibold font-mono">
              <span>CoverLetter_Draft_V1.pdf</span>
              <span className="text-indigo-400">2026 Revision</span>
            </div>

            {/* Letter Sheet */}
            <div className="p-8 md:p-10">
              <textarea
                value={coverLetter}
                onChange={(e) => onUpdateCoverLetter(e.target.value)}
                className="bg-transparent w-full min-h-[450px] font-sans text-sm text-slate-200 leading-relaxed focus:outline-none resize-y border-0 p-0"
                style={{ whiteSpace: "pre-wrap" }}
              />
            </div>
          </div>
        </div>

        {/* AI Co-Writer Refinement Panel (Right 1 col) */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-1.5 font-display">
            <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
            AI Refinement Co-Writer
          </h4>

          <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-4">
            <p className="text-xs text-slate-300 leading-relaxed">
              Want to adjust the tone, emphasize specific milestones, or keep it ultra-brief? Describe your adjustments below:
            </p>

            <form onSubmit={handleRefine} className="space-y-3">
              <textarea
                rows={4}
                required
                placeholder="e.g. 'Make the letter sound more passionate about mentoring team members' or 'Shorten it to three concise paragraphs'..."
                value={refinePrompt}
                onChange={(e) => setRefinePrompt(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-black/20 border border-white/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white placeholder-slate-500"
              />

              <button
                type="submit"
                disabled={isRefining || !refinePrompt.trim()}
                className={`w-full py-2.5 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-2 transition cursor-pointer ${
                  isRefining || !refinePrompt.trim()
                    ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5"
                    : "bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/15"
                }`}
              >
                {isRefining ? (
                  <>
                    <Loader className="w-3.5 h-3.5 animate-spin" />
                    <span>Updating Letter...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Refine with AI</span>
                  </>
                )}
              </button>
            </form>

            {errorMsg && (
              <div className="p-3 bg-rose-500/10 text-rose-400 text-xs rounded-xl border border-rose-500/20">
                {errorMsg}
              </div>
            )}

            <div className="pt-2 border-t border-white/10 text-[11px] text-slate-400 space-y-1">
              <p className="font-bold text-indigo-300">Refinement Quick Ideas:</p>
              <ul className="list-disc pl-4 space-y-1 text-slate-300">
                <li>"Tone down the formality to conversational"</li>
                <li>"Mention my specific certification in Scrum"</li>
                <li>"Highlight my interest in cloud microservices"</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
