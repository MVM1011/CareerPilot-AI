import { AlertOctagon, AlertTriangle, Info, CheckCircle, FileSpreadsheet, RefreshCw } from "lucide-react";
import { ATSScoring } from "../types";

interface ATSScoringTabProps {
  data: ATSScoring;
}

export default function ATSScoringTab({ data }: ATSScoringTabProps) {
  const { atsScore, formattingIssues, resumeOptimizationTips } = data;

  const getSeverityBadge = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "high":
        return {
          bg: "bg-rose-500/10 border-rose-500/20 text-rose-400",
          icon: <AlertOctagon className="w-3.5 h-3.5" />,
          label: "Critical Parse Block",
        };
      case "medium":
        return {
          bg: "bg-amber-500/10 border-amber-500/20 text-amber-400",
          icon: <AlertTriangle className="w-3.5 h-3.5" />,
          label: "Warning",
        };
      default:
        return {
          bg: "bg-slate-500/10 border-slate-500/20 text-slate-300",
          icon: <Info className="w-3.5 h-3.5" />,
          label: "Optimization Opportunity",
        };
    }
  };

  const getAtsColorClass = (score: number) => {
    if (score >= 85) return "text-emerald-400";
    if (score >= 70) return "text-amber-400";
    return "text-rose-400";
  };

  return (
    <div id="ats-scoring-panel" className="space-y-8 animate-fade-in">
      {/* ATS Header Score Card */}
      <div className="bg-white/5 text-white rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10 shadow-lg backdrop-blur-md">
        <div className="space-y-2 text-center md:text-left max-w-lg">
          <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full">
            Parser Optimization Engine
          </span>
          <h3 className="text-xl font-bold text-white font-display">Applicant Tracking System (ATS) Scoring</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Many enterprise employers use ATS scanners to filter resumes before human reviews. This scoring represents how cleanly your file is structured, indexed, and parsed by standard machines.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center p-6 bg-black/20 rounded-xl border border-white/10 min-w-[160px]">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ATS Match</span>
          <span className={`text-5xl font-extrabold my-1 ${getAtsColorClass(atsScore)}`}>
            {atsScore}%
          </span>
          <span className="text-[10px] text-slate-500 font-medium font-mono">Goal: &gt; 80% to clear</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Formatting Issues (Left 2 columns) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5 font-display">
              <FileSpreadsheet className="w-4 h-4 text-slate-400" />
              Formatting Fixes Needed ({formattingIssues.length})
            </h4>
            <span className="text-xs text-slate-500">Fix these to elevate score</span>
          </div>

          <div className="space-y-3">
            {formattingIssues.map((issueItem, index) => {
              const badge = getSeverityBadge(issueItem.severity);
              return (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-white/15 transition-all flex flex-col sm:flex-row gap-4 justify-between items-start"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border flex items-center gap-1 ${badge.bg}`}>
                        {badge.icon}
                        {badge.label}
                      </span>
                      <h5 className="text-sm font-bold text-white">{issueItem.issue}</h5>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed pl-1">
                      <span className="font-semibold text-slate-400">How to Fix:</span> {issueItem.fix}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Resume Optimization Tips (Right 1 column) */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-1.5 font-display">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            General Optimization Tips
          </h4>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
            {resumeOptimizationTips.map((tip, index) => (
              <div key={index} className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5 font-mono">
                  {index + 1}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {tip}
                </p>
              </div>
            ))}

            <div className="bg-indigo-500/5 rounded-xl p-4 border border-indigo-500/15 text-center space-y-2 mt-4">
              <RefreshCw className="w-5 h-5 text-indigo-400 mx-auto animate-spin-slow" />
              <p className="text-[11px] font-bold text-indigo-300">Need a clean template?</p>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Ensure a simple single-column layout using Arial, Calibri, or Garamond fonts with no floating text frames.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
