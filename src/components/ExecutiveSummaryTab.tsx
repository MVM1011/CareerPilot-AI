import { Award, CheckCircle2, TrendingUp, Calendar, AlertTriangle } from "lucide-react";
import { motion } from "motion/react";
import { ExecutiveSummary } from "../types";

interface ExecutiveSummaryTabProps {
  data: ExecutiveSummary;
}

export default function ExecutiveSummaryTab({ data }: ExecutiveSummaryTabProps) {
  const { overallMatchScore, summary, strengths, growthAreas, strategicPlan } = data;

  // Score color selector
  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
    if (score >= 70) return "text-amber-400 bg-amber-500/10 border-amber-500/20";
    return "text-rose-400 bg-rose-500/10 border-rose-500/20";
  };

  const getScoreBg = (score: number) => {
    if (score >= 85) return "bg-emerald-500";
    if (score >= 70) return "bg-amber-500";
    return "bg-rose-500";
  };

  return (
    <div id="executive-summary-panel" className="space-y-8 animate-fade-in">
      {/* Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Match Score Card */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col justify-between items-center text-center">
          <div className="space-y-1">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Overall Role Fit</h4>
            <p className="text-[11px] text-slate-500">Calculated across 6 dynamic benchmarks</p>
          </div>
          <div className="relative my-4 flex items-center justify-center">
            {/* Circle Ring Progress */}
            <svg className="w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                className="stroke-white/5"
                strokeWidth="10"
                fill="transparent"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                className={`transition-all duration-1000 ease-out ${
                  overallMatchScore >= 85 ? "stroke-emerald-500" : overallMatchScore >= 70 ? "stroke-amber-500" : "stroke-rose-500"
                }`}
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 56}
                strokeDashoffset={2 * Math.PI * 56 * (1 - overallMatchScore / 100)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-3xl font-extrabold tracking-tight text-white">{overallMatchScore}</span>
              <span className="text-slate-400 text-sm font-medium">/100</span>
            </div>
          </div>
          <span className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${getScoreColor(overallMatchScore)}`}>
            {overallMatchScore >= 85 ? "Outstanding Candidate" : overallMatchScore >= 70 ? "Strong Fit with Gaps" : "Development Needed"}
          </span>
        </div>

        {/* Career Mentor Executive Narrative */}
        <div className="md:col-span-2 bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col justify-between">
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5 font-display">
              <Award className="w-4 h-4 text-indigo-400" />
              Career Mentor Executive Narrative
            </h4>
            <div className="text-sm text-slate-300 leading-relaxed space-y-3 whitespace-pre-line">
              {summary}
            </div>
          </div>
          <div className="pt-4 mt-4 border-t border-white/10 flex items-center gap-2 text-xs text-slate-500">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span>Aligned with current 2026 industry requirements for this seniority.</span>
          </div>
        </div>
      </div>

      {/* Strengths and Growth Areas Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths Card */}
        <div className="bg-emerald-500/5 border border-emerald-500/15 p-6 rounded-2xl space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2 font-display">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            Standout Strengths
          </h4>
          <ul className="space-y-3">
            {strengths.map((strength, index) => (
              <li key={index} className="flex gap-2 text-sm text-slate-300 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Growth Areas Card */}
        <div className="bg-rose-500/5 border border-rose-500/15 p-6 rounded-2xl space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2 font-display">
            <AlertTriangle className="w-5 h-5 text-rose-400" />
            Critical Development Areas
          </h4>
          <ul className="space-y-3">
            {growthAreas.map((area, index) => (
              <li key={index} className="flex gap-2 text-sm text-slate-300 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-2 shrink-0" />
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3-Month Strategic Action Plan */}
      <div className="bg-indigo-500/5 border border-indigo-500/15 p-6 rounded-2xl space-y-6">
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-2 font-display">
            <Calendar className="w-5 h-5 text-indigo-400" />
            3-Month Strategic Action Plan
          </h4>
          <p className="text-xs text-slate-500 mt-1">A curated weekly development outline formulated by your mentor agent</p>
        </div>

        <div className="relative pl-6 border-l border-indigo-500/20 space-y-6 ml-3">
          {strategicPlan.map((step, index) => (
            <div key={index} className="relative animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              {/* Timeline dot */}
              <div className="absolute -left-[31px] top-1 w-4.5 h-4.5 rounded-full bg-[#0c0e14] border-4 border-indigo-500 flex items-center justify-center shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
              <div className="space-y-1">
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                  Phase {index + 1}
                </span>
                <p className="text-sm text-slate-300 leading-relaxed font-medium">{step}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
