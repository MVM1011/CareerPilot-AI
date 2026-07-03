import React, { useState } from "react";
import { Compass, Sparkles, AlertCircle, RefreshCw, CheckCircle2, ChevronRight, GraduationCap, Briefcase } from "lucide-react";
import ResumeUploader from "./components/ResumeUploader";
import ReportDashboard from "./components/ReportDashboard";
import { FullAnalysisResponse } from "./types";

export default function App() {
  const [analysisResult, setAnalysisResult] = useState<FullAnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Loading sub-status messages for parallel agents
  const [loadingStep, setLoadingStep] = useState(0);

  const startLoadingSteps = () => {
    setLoadingStep(1);
    const intervals = [
      setTimeout(() => setLoadingStep(2), 3000),
      setTimeout(() => setLoadingStep(3), 6000),
      setTimeout(() => setLoadingStep(4), 10000),
      setTimeout(() => setLoadingStep(5), 13000),
      setTimeout(() => setLoadingStep(6), 16000),
    ];
    return () => intervals.forEach(clearTimeout);
  };

  const handleAnalyze = async (title: string, desc: string, resumeText: string) => {
    setIsLoading(true);
    setErrorMsg("");
    setJobTitle(title);
    setJobDescription(desc);

    const stopLoadingSteps = startLoadingSteps();

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          jobTitle: title,
          jobDescription: desc,
          resumeText,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to analyze your career fit. Please make sure the Gemini API key is configured.");
      }

      const data: FullAnalysisResponse = await response.json();
      setAnalysisResult(data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
      stopLoadingSteps();
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setJobTitle("");
    setJobDescription("");
    setErrorMsg("");
  };

  const handleUpdateCoverLetter = (newText: string) => {
    if (analysisResult) {
      setAnalysisResult({
        ...analysisResult,
        coverLetter: {
          ...analysisResult.coverLetter,
          coverLetter: newText,
        },
      });
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-100 selection:bg-indigo-500/30">
      {/* Navigation Header */}
      <header className="border-b border-white/10 backdrop-blur-md bg-white/5 sticky top-0 z-50 print:hidden">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-emerald-400 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight text-white font-display flex items-center gap-1.5">
                CareerPilot <span className="text-[10px] bg-white/10 border border-white/10 text-slate-300 px-2 py-0.5 rounded-full font-sans font-bold">AI</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-semibold tracking-wide">Dynamic Professional Evaluation</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold text-slate-400">
            <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-medium border border-white/10">v2.6 Enterprise Suite</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        
        {/* State 1: Active Analysis Loading Overlay */}
        {isLoading && (
          <div className="max-w-2xl mx-auto text-center py-16 px-6 glass-card rounded-3xl space-y-8 animate-fade-in shadow-xl shadow-indigo-950/20">
            <div className="relative inline-flex items-center justify-center">
              {/* Outer Pulsing Glow */}
              <div className="absolute inset-0 bg-indigo-500/20 rounded-full animate-ping" />
              {/* Spinning Logo */}
              <div className="p-6 bg-indigo-500/10 text-indigo-300 rounded-full border border-indigo-500/20 relative">
                <Compass className="w-12 h-12 animate-spin-slow" />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold tracking-tight text-white font-display">6 AI agents running in parallel</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Our specialized systems are concurrently evaluating your resume keywords, formatting structures, core gaps, and learning roadmaps.
              </p>
            </div>

            {/* Parallel Agent Progress Steps Checklist */}
            <div className="max-w-sm mx-auto text-left border border-white/5 bg-black/20 rounded-2xl p-5 space-y-3 text-xs">
              <div className="flex items-center justify-between font-bold text-slate-500 uppercase tracking-wider border-b border-white/10 pb-2 mb-2 text-[10px]">
                <span>Active Agent Pipeline</span>
                <span className="text-indigo-400">Concurrences: 6/6</span>
              </div>

              {/* Step 1 */}
              <div className="flex items-center justify-between">
                <span className="text-slate-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  🌟 Executive Summary Agent
                </span>
                {loadingStep >= 1 ? (
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Parsed
                  </span>
                ) : (
                  <span className="text-slate-500 italic">Initializing...</span>
                )}
              </div>

              {/* Step 2 */}
              <div className="flex items-center justify-between">
                <span className="text-slate-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  📄 ATS Formatting Advisor
                </span>
                {loadingStep >= 2 ? (
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Checked
                  </span>
                ) : (
                  <span className="text-slate-500 italic">Reading headings...</span>
                )}
              </div>

              {/* Step 3 */}
              <div className="flex items-center justify-between">
                <span className="text-slate-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  💼 Job Keyword Taxonomy Matcher
                </span>
                {loadingStep >= 3 ? (
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Aligned
                  </span>
                ) : (
                  <span className="text-slate-500 italic">Counting terms...</span>
                )}
              </div>

              {/* Step 4 */}
              <div className="flex items-center justify-between">
                <span className="text-slate-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  📚 Learning Roadmap Strategist
                </span>
                {loadingStep >= 4 ? (
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Structured
                  </span>
                ) : (
                  <span className="text-slate-500 italic">Mapping courses...</span>
                )}
              </div>

              {/* Step 5 */}
              <div className="flex items-center justify-between">
                <span className="text-slate-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  🎤 Interview Preparation Coach
                </span>
                {loadingStep >= 5 ? (
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Designed
                  </span>
                ) : (
                  <span className="text-slate-500 italic">Drafting answers...</span>
                )}
              </div>

              {/* Step 6 */}
              <div className="flex items-center justify-between">
                <span className="text-slate-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  ✉️ Tailwind Cover Letter Drafter
                </span>
                {loadingStep >= 6 ? (
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Written
                  </span>
                ) : (
                  <span className="text-slate-500 italic">Final formatting...</span>
                )}
              </div>
            </div>

            <div className="text-[10px] text-slate-500 uppercase tracking-widest pt-2">
              Building dynamic timeline... Estimated total completion: ~15s
            </div>
          </div>
        )}

        {/* State 2: Main Dashboard Output */}
        {analysisResult && !isLoading && (
          <ReportDashboard
            data={analysisResult}
            jobTitle={jobTitle}
            jobDescription={jobDescription}
            onReset={handleReset}
            onUpdateCoverLetter={handleUpdateCoverLetter}
          />
        )}

        {/* State 3: Input Form Landing Page */}
        {!analysisResult && !isLoading && (
          <div className="space-y-12">
            {/* Visual Welcome Board */}
            <div className="text-center space-y-4 max-w-3xl mx-auto print:hidden">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 animate-pulse text-indigo-400" />
                Next-Gen Career Optimization Engine
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white font-display bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                Pilot Your Professional Path
              </h2>
              <p className="text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Connect your resume directly with enterprise requirements. Analyze alignments, format structure for ATS parsers, structure micro-courses, practice realistic mock interviews, and refine specialized cover letters.
              </p>
            </div>

            {/* Error Message Display */}
            {errorMsg && (
              <div className="max-w-4xl mx-auto p-4 bg-rose-500/10 text-rose-300 border border-rose-500/20 rounded-xl flex items-start gap-3 text-xs leading-relaxed shadow-xs animate-fade-in">
                <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5 text-rose-400" />
                <div>
                  <span className="font-bold">Evaluation Blocked:</span> {errorMsg}
                </div>
              </div>
            )}

            {/* Resume Uploader Form */}
            <ResumeUploader onAnalyze={handleAnalyze} isLoading={isLoading} />
          </div>
        )}
      </main>
    </div>
  );
}
