import { CheckCircle2, XCircle, Sparkles, Sliders } from "lucide-react";
import { JobMatch } from "../types";

interface JobMatchTabProps {
  data: JobMatch;
}

export default function JobMatchTab({ data }: JobMatchTabProps) {
  const { matchedSkills, missingKeywords, relevanceScoring } = data;

  return (
    <div id="job-match-panel" className="space-y-8 animate-fade-in">
      {/* Visual Alignment Meters */}
      <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-6">
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-1.5 font-display">
            <Sliders className="w-4 h-4 text-indigo-400" />
            Skill Category Relevance Scoring
          </h4>
          <p className="text-xs text-slate-500 mt-1">Weighted breakdown of alignment factors found in your resume relative to the posting</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {relevanceScoring.map((item, index) => (
            <div key={index} className="space-y-2 bg-black/20 p-4 rounded-xl border border-white/5 shadow-md">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-300">{item.category}</span>
                <span className={`font-semibold px-2 py-0.5 rounded ${
                  item.score >= 80 ? "text-emerald-400 bg-emerald-500/10" : item.score >= 60 ? "text-amber-400 bg-amber-500/10" : "text-rose-400 bg-rose-500/10"
                }`}>
                  {item.score}%
                </span>
              </div>
              <div className="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${
                    item.score >= 80 ? "bg-emerald-500" : item.score >= 60 ? "bg-amber-500" : "bg-rose-500"
                  }`}
                  style={{ width: `${item.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Matched vs Missing Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Matched Skills */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-emerald-500/10 rounded-lg text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white font-display">Matching Skills & Keywords</h4>
              <p className="text-[11px] text-slate-400">Excellent! These are high-priority terms also present in your resume.</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {matchedSkills.length > 0 ? (
              matchedSkills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {skill}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-500 italic">No direct matches identified. Try adjusting terminology.</span>
            )}
          </div>
        </div>

        {/* Missing Keywords */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-rose-500/10 rounded-lg text-rose-400">
              <XCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white font-display">Missing Key Terms & Gaps</h4>
              <p className="text-[11px] text-slate-400">Add these to your resume or projects to boost response rates.</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {missingKeywords.length > 0 ? (
              missingKeywords.map((keyword, index) => (
                <span
                  key={index}
                  className="bg-rose-500/10 text-rose-300 border border-rose-500/20 px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
                  {keyword}
                </span>
              ))
            ) : (
              <span className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-xl text-center w-full font-bold">
                Outstanding! No critical missing keywords found!
              </span>
            )}
          </div>

          {missingKeywords.length > 0 && (
            <div className="bg-amber-500/5 border border-amber-500/15 p-4 rounded-xl flex gap-2.5 items-start mt-4 animate-fade-in">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-[11px] text-amber-300 leading-relaxed">
                <span className="font-bold">Protip:</span> Incorporate these missing terms naturally in your "Professional Experience" descriptions instead of just listing them in a standalone skill section. This scores significantly higher in semantic ATS parsers.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
