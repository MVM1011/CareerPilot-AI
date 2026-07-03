import React, { useState } from "react";
import {
  Award,
  FileCheck,
  Target,
  GraduationCap,
  MessageSquare,
  FileText,
  Printer,
  ChevronRight,
  ArrowLeft,
  Briefcase,
  X,
  Download,
  ExternalLink,
  Info,
} from "lucide-react";
import { FullAnalysisResponse } from "../types";
import ExecutiveSummaryTab from "./ExecutiveSummaryTab";
import ATSScoringTab from "./ATSScoringTab";
import JobMatchTab from "./JobMatchTab";
import LearningRoadmapTab from "./LearningRoadmapTab";
import MockInterviewTab from "./MockInterviewTab";
import CoverLetterTab from "./CoverLetterTab";

interface ReportDashboardProps {
  data: FullAnalysisResponse;
  jobTitle: string;
  jobDescription?: string;
  onReset: () => void;
  onUpdateCoverLetter: (newText: string) => void;
}

type TabType = "summary" | "ats" | "match" | "roadmap" | "interview" | "cover-letter";

export default function ReportDashboard({
  data,
  jobTitle,
  jobDescription = "",
  onReset,
  onUpdateCoverLetter,
}: ReportDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>("summary");

  const [showExportModal, setShowExportModal] = useState(false);

  const { executiveSummary, atsScoring, jobMatch, learningRoadmap, mockInterview, coverLetter } = data;

  const tabs = [
    { id: "summary" as TabType, label: "Executive Summary", icon: <Award className="w-4 h-4" />, desc: "Career mentor plan" },
    { id: "ats" as TabType, label: "ATS Scoring", icon: <FileCheck className="w-4 h-4" />, desc: "Resume formatting fixes" },
    { id: "match" as TabType, label: "Job Match", icon: <Target className="w-4 h-4" />, desc: "Keywords & skill gaps" },
    { id: "roadmap" as TabType, label: "Learning Roadmap", icon: <GraduationCap className="w-4 h-4" />, desc: "Clickable course paths" },
    { id: "interview" as TabType, label: "Mock Interview", icon: <MessageSquare className="w-4 h-4" />, desc: "Score practiced answers" },
    { id: "cover-letter" as TabType, label: "Cover Letter", icon: <FileText className="w-4 h-4" />, desc: "Tailored AI cover letter" },
  ];

  // Helper to trigger browser print dialog
  const triggerNativePrint = () => {
    window.print();
  };

  // Helper to download the report as a beautifully pre-styled standalone offline HTML file
  const downloadHtmlReport = () => {
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CareerPilot AI Report - ${jobTitle}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
  <style>
    body {
      font-family: 'Inter', sans-serif;
      background-color: #0c0e14;
      color: #e2e8f0;
    }
    .font-display {
      font-family: 'Space Grotesk', sans-serif;
    }
    .font-mono {
      font-family: 'JetBrains Mono', monospace;
    }
    @media print {
      body {
        background-color: #ffffff !important;
        color: #0f172a !important;
      }
      .no-print {
        display: none !important;
      }
      .print-card {
        border: 1px solid #e2e8f0 !important;
        background-color: #ffffff !important;
        color: #0f172a !important;
        box-shadow: none !important;
      }
      .print-text-dark {
        color: #0f172a !important;
      }
      .print-text-muted {
        color: #475569 !important;
      }
    }
  </style>
</head>
<body class="p-8 max-w-4xl mx-auto space-y-12 pb-24">
  <!-- Interactive Navigation Bar for Offline View -->
  <div class="no-print bg-indigo-950/40 border border-indigo-500/30 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4 shadow-xl backdrop-blur-md">
    <div>
      <h1 class="text-lg font-bold font-display text-white">CareerPilot AI Offline Report</h1>
      <p class="text-xs text-slate-400">Save, print, or share this document freely. Press Ctrl+P or Cmd+P to save as a clean PDF.</p>
    </div>
    <button onclick="window.print()" class="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-6 py-3 rounded-xl transition duration-200 shadow-lg shadow-indigo-600/20 cursor-pointer">
      🖨️ Print / Save as PDF
    </button>
  </div>

  <!-- Print Header -->
  <div class="border-b-2 border-indigo-500/30 pb-6 flex justify-between items-end">
    <div>
      <h1 class="text-3xl font-extrabold tracking-tight font-display text-white print-text-dark">CAREERPILOT AI</h1>
      <p class="text-xs font-bold tracking-wider text-indigo-400 uppercase mt-1">
        Automated Resume Evaluation & Fit Analysis
      </p>
    </div>
    <div class="text-right text-xs text-slate-400 print-text-muted">
      <p class="font-bold text-white print-text-dark">Target Role: ${jobTitle}</p>
      <p class="font-mono">Date: ${new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
    </div>
  </div>

  <!-- SECTION 1: Executive Summary -->
  <section class="space-y-4 print-card bg-white/5 border border-white/10 p-6 rounded-2xl shadow-xl">
    <h2 class="text-xl font-bold font-display pb-2 border-b border-white/10 text-white print-text-dark flex justify-between">
      <span>1. Executive Summary & Fit Score</span>
      <span class="text-indigo-400 font-extrabold">${executiveSummary.overallMatchScore}/100</span>
    </h2>
    <p class="leading-relaxed whitespace-pre-line text-slate-300 print-text-muted text-sm">${executiveSummary.summary}</p>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
      <div class="bg-emerald-500/5 border border-emerald-500/10 p-4 rounded-xl">
        <h3 class="font-bold text-emerald-400 text-xs uppercase tracking-wider mb-2">Standout Strengths:</h3>
        <ul class="list-disc pl-4 space-y-1 text-xs text-slate-300 print-text-muted">
          ${executiveSummary.strengths.map((s) => `<li>${s}</li>`).join("")}
        </ul>
      </div>
      <div class="bg-rose-500/5 border border-rose-500/10 p-4 rounded-xl">
        <h3 class="font-bold text-rose-400 text-xs uppercase tracking-wider mb-2">Critical Growth Areas:</h3>
        <ul class="list-disc pl-4 space-y-1 text-xs text-slate-300 print-text-muted">
          ${executiveSummary.growthAreas.map((g) => `<li>${g}</li>`).join("")}
        </ul>
      </div>
    </div>

    <div class="pt-4 space-y-2">
      <h3 class="font-bold text-indigo-300 text-xs uppercase tracking-wider">3-Month Strategic Roadmap:</h3>
      <ol class="list-decimal pl-4 space-y-1.5 text-xs text-slate-300 print-text-muted">
        ${executiveSummary.strategicPlan.map((step) => `<li class="leading-relaxed">${step}</li>`).join("")}
      </ol>
    </div>
  </section>

  <!-- SECTION 2: ATS Scoring & Formatting -->
  <section class="space-y-4 print-card bg-white/5 border border-white/10 p-6 rounded-2xl shadow-xl">
    <h2 class="text-xl font-bold font-display pb-2 border-b border-white/10 text-white print-text-dark flex justify-between">
      <span>2. ATS Parser Compatibility</span>
      <span class="text-indigo-400 font-extrabold">${atsScoring.atsScore}%</span>
    </h2>
    <p class="text-xs text-slate-400 print-text-muted">
      Structural audit warnings identified by automated parsed schemas:
    </p>
    
    <div class="space-y-3">
      ${atsScoring.formattingIssues.map((issue) => `
        <div class="border-l-2 border-indigo-500/30 pl-4 space-y-1">
          <p class="font-bold text-white print-text-dark text-xs">Issue: ${issue.issue} (${issue.severity.toUpperCase()})</p>
          <p class="text-xs text-slate-300 print-text-muted">Recommended Fix: ${issue.fix}</p>
        </div>
      `).join("")}
    </div>

    <div class="pt-4 space-y-2">
      <h3 class="font-bold text-indigo-300 text-xs uppercase tracking-wider">Optimization Bulletins:</h3>
      <ul class="list-disc pl-4 space-y-1 text-xs text-slate-300 print-text-muted">
        ${atsScoring.resumeOptimizationTips.map((tip) => `<li>${tip}</li>`).join("")}
      </ul>
    </div>
  </section>

  <!-- SECTION 3: Job Match & Skill Keywords -->
  <section class="space-y-4 print-card bg-white/5 border border-white/10 p-6 rounded-2xl shadow-xl">
    <h2 class="text-xl font-bold font-display pb-2 border-b border-white/10 text-white print-text-dark">
      3. Keyword Matching & Taxonomy
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="bg-emerald-500/5 border border-emerald-500/10 p-4 rounded-xl">
        <h3 class="font-bold text-emerald-400 text-xs uppercase tracking-wider mb-2">Matched Skills:</h3>
        <div class="flex flex-wrap gap-1.5">
          ${jobMatch.matchedSkills.map((s) => `<span class="border border-emerald-500/25 bg-emerald-500/10 text-emerald-300 px-2.5 py-1 rounded text-[10px] font-mono">${s}</span>`).join("")}
        </div>
      </div>
      <div class="bg-rose-500/5 border border-rose-500/10 p-4 rounded-xl">
        <h3 class="font-bold text-rose-400 text-xs uppercase tracking-wider mb-2">Missing Keywords required by Job:</h3>
        <div class="flex flex-wrap gap-1.5">
          ${jobMatch.missingKeywords.length > 0 
            ? jobMatch.missingKeywords.map((k) => `<span class="border border-rose-500/25 bg-rose-500/10 text-rose-300 px-2.5 py-1 rounded text-[10px] font-mono">${k}</span>`).join("")
            : `<span class="text-xs text-emerald-400 font-bold">Outstanding! No critical missing keywords found!</span>`
          }
        </div>
      </div>
    </div>

    <div class="pt-4 space-y-2">
      <h3 class="font-bold text-indigo-300 text-xs uppercase tracking-wider">Relevance Breakdown:</h3>
      <table class="w-full text-left text-xs border-collapse">
        <thead>
          <tr class="border-b border-white/10 text-slate-400 print-text-muted">
            <th class="py-2">Category</th>
            <th class="py-2 text-right">Alignment Score</th>
          </tr>
        </thead>
        <tbody>
          ${jobMatch.relevanceScoring.map((item) => `
            <tr class="border-b border-white/5 text-slate-300 print-text-muted">
              <td class="py-1.5">${item.category}</td>
              <td class="py-1.5 text-right font-bold text-white print-text-dark">${item.score}%</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 4: Learning Roadmap -->
  <section class="space-y-4 print-card bg-white/5 border border-white/10 p-6 rounded-2xl shadow-xl">
    <h2 class="text-xl font-bold font-display pb-2 border-b border-white/10 text-white print-text-dark">
      4. Tailored Learning Roadmap
    </h2>
    <div class="space-y-4">
      ${learningRoadmap.roadmapSteps.map((step, idx) => `
        <div class="space-y-2 border-b border-white/5 pb-4 last:border-b-0">
          <h3 class="font-bold text-white print-text-dark text-xs font-display">
            Step ${idx + 1}: ${step.topic} (${step.estimatedWeeks} Weeks)
          </h3>
          <p class="text-xs text-slate-300 print-text-muted">Acquired Competencies: ${step.skillsAcquired.join(", ")}</p>
          <div class="text-xs text-indigo-300 print-text-muted">
            <span class="font-bold">Recommended study materials:</span> 
            ${step.courses.map((c) => `<a href="${c.link}" target="_blank" class="underline text-indigo-400 hover:text-indigo-300">${c.title} (${c.provider})</a>`).join(" | ")}
          </div>
        </div>
      `).join("")}
    </div>
  </section>

  <!-- SECTION 5: Mock Interview Questions -->
  <section class="space-y-4 print-card bg-white/5 border border-white/10 p-6 rounded-2xl shadow-xl">
    <h2 class="text-xl font-bold font-display pb-2 border-b border-white/10 text-white print-text-dark">
      5. Tailored Interview Prep Questions
    </h2>
    <div class="space-y-4">
      ${mockInterview.interviewQuestions.map((q, idx) => `
        <div class="space-y-1">
          <p class="font-bold text-xs text-white print-text-dark">Q${idx + 1}. [${q.type}] ${q.question}</p>
          <p class="text-[11px] text-slate-400 print-text-muted leading-relaxed italic">Objective: ${q.rationale}</p>
          <p class="text-[11px] text-slate-300 print-text-muted">
            <span class="font-bold text-indigo-300">Key aspects to include:</span> ${q.idealAnswerBulletPoints.join(", ")}
          </p>
        </div>
      `).join("")}
    </div>
  </section>

  <!-- SECTION 6: Cover Letter -->
  <section class="space-y-4 print-card bg-white/5 border border-white/10 p-6 rounded-2xl shadow-xl">
    <h2 class="text-xl font-bold font-display pb-2 border-b border-white/10 text-white print-text-dark">
      6. Tailored Professional Cover Letter
    </h2>
    <div class="p-4 border border-white/10 rounded whitespace-pre-wrap font-mono text-xs text-slate-300 print-text-muted leading-relaxed bg-black/30">
      ${coverLetter.coverLetter}
    </div>
  </section>

  <!-- Footer -->
  <div class="pt-8 border-t border-white/10 text-center text-[10px] text-slate-400 print-text-muted">
    CareerPilot AI Evaluation Report — Generated on demand. All Rights Reserved 2026.
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `CareerPilot_Report_${jobTitle.replace(/[^a-z0-9]/gi, '_')}.html`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Helper to download the report as a cleanly structured Markdown document (.md)
  const downloadMarkdownReport = () => {
    let mdContent = `# CAREERPILOT AI - EVALUATION REPORT\n`;
    mdContent += `**Target Role:** ${jobTitle}\n`;
    mdContent += `**Date:** ${new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}\n\n`;
    
    mdContent += `## 1. Executive Summary & Fit Score\n`;
    mdContent += `**Overall Match Score:** ${executiveSummary.overallMatchScore}/100\n\n`;
    mdContent += `${executiveSummary.summary}\n\n`;
    
    mdContent += `### Standout Strengths:\n`;
    executiveSummary.strengths.forEach((s) => {
      mdContent += `- ${s}\n`;
    });
    mdContent += `\n### Critical Growth Areas:\n`;
    executiveSummary.growthAreas.forEach((g) => {
      mdContent += `- ${g}\n`;
    });
    
    mdContent += `\n### 3-Month Action Strategy:\n`;
    executiveSummary.strategicPlan.forEach((step, idx) => {
      mdContent += `${idx + 1}. ${step}\n`;
    });
    
    mdContent += `\n---\n\n`;
    
    mdContent += `## 2. ATS Parser Compatibility\n`;
    mdContent += `**ATS Score:** ${atsScoring.atsScore}%\n\n`;
    mdContent += `### Formatting Issues Identified:\n`;
    atsScoring.formattingIssues.forEach((issue) => {
      mdContent += `- **Issue:** ${issue.issue} (${issue.severity.toUpperCase()})\n  **Recommended Fix:** ${issue.fix}\n`;
    });
    
    mdContent += `\n### General Optimization Tips:\n`;
    atsScoring.resumeOptimizationTips.forEach((tip) => {
      mdContent += `- ${tip}\n`;
    });
    
    mdContent += `\n---\n\n`;
    
    mdContent += `## 3. Keyword Matching & Taxonomy\n`;
    mdContent += `\n### Matched Skills found in Resume:\n`;
    if (jobMatch.matchedSkills.length > 0) {
      jobMatch.matchedSkills.forEach((s) => {
        mdContent += `- ${s}\n`;
      });
    } else {
      mdContent += `*No direct matches identified.*\n`;
    }
    
    mdContent += `\n### Missing Keywords required by Job:\n`;
    if (jobMatch.missingKeywords.length > 0) {
      jobMatch.missingKeywords.forEach((k) => {
        mdContent += `- ${k}\n`;
      });
    } else {
      mdContent += `*Outstanding! No critical missing keywords found!*\n`;
    }
    
    mdContent += `\n### Relevance Breakdown:\n`;
    jobMatch.relevanceScoring.forEach((item) => {
      mdContent += `- **${item.category}:** ${item.score}%\n`;
    });
    
    mdContent += `\n---\n\n`;
    
    mdContent += `## 4. Tailored Learning Roadmap\n`;
    learningRoadmap.roadmapSteps.forEach((step, idx) => {
      mdContent += `### Step ${idx + 1}: ${step.topic} (${step.estimatedWeeks} Weeks)\n`;
      mdContent += `**Acquired Competencies:** ${step.skillsAcquired.join(", ")}\n`;
      mdContent += `**Recommended Study Materials:**\n`;
      step.courses.forEach((c) => {
        mdContent += `- [${c.title} (${c.provider})](${c.link})\n`;
      });
      mdContent += `\n`;
    });
    
    mdContent += `\n---\n\n`;
    
    mdContent += `## 5. Tailored Interview Prep Questions\n`;
    mockInterview.interviewQuestions.forEach((q, idx) => {
      mdContent += `### Q${idx + 1}. [${q.type}] ${q.question}\n`;
      mdContent += `*Objective:* ${q.rationale}\n`;
      mdContent += `*Key aspects to include:* ${q.idealAnswerBulletPoints.join(", ")}\n\n`;
    });
    
    mdContent += `\n---\n\n`;
    
    mdContent += `## 6. Tailored Professional Cover Letter\n\n`;
    mdContent += `\`\`\`\n${coverLetter.coverLetter}\n\`\`\`\n\n`;
    
    mdContent += `\n\n*CareerPilot AI Evaluation Report — Generated on demand. All Rights Reserved 2026.*\n`;

    const blob = new Blob([mdContent], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `CareerPilot_Report_${jobTitle.replace(/[^a-z0-9]/gi, '_')}.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Open export option modal instead of just printing directly
  const handlePrint = () => {
    setShowExportModal(true);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Breadcrumb & Actions Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-5 print:hidden">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onReset}
            className="group text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            <span>Analyze another resume</span>
          </button>
          
          <div className="flex items-center gap-2 mt-1">
            <div className="p-1 bg-white/5 text-indigo-400 rounded border border-white/10">
              <Briefcase className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white font-display">
              {jobTitle} Analysis Report
            </h2>
          </div>
        </div>

        {/* Global PDF Export Button */}
        <button
          type="button"
          onClick={handlePrint}
          className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-5 py-3 rounded-xl flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-900/20 cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Export Full Report (PDF)</span>
        </button>
      </div>

      {/* Main Interactive Screen Layout (Hidden during print) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 print:hidden">
        {/* Sidebar Nav (1 column) */}
        <div className="lg:col-span-1 space-y-2">
          <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3 block px-2">
            CareerPilot Agents
          </label>
          <nav className="space-y-1 bg-black/20 p-4 rounded-2xl border border-white/5 backdrop-blur-sm">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-all duration-150 cursor-pointer border ${
                  activeTab === tab.id
                    ? "bg-indigo-500/20 text-indigo-300 border-indigo-500/30 shadow-lg shadow-indigo-500/5"
                    : "bg-transparent text-slate-400 hover:bg-white/5 hover:text-white border-transparent"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={activeTab === tab.id ? "text-indigo-400" : "text-slate-400"}>
                    {tab.icon}
                  </div>
                  <div>
                    <span className="text-xs font-bold block">{tab.label}</span>
                    <span className={`text-[10px] block ${activeTab === tab.id ? "text-slate-300" : "text-slate-500"}`}>
                      {tab.desc}
                    </span>
                  </div>
                </div>
                <ChevronRight className={`w-3.5 h-3.5 transition ${activeTab === tab.id ? "text-indigo-400 opacity-100 translate-x-0.5" : "text-slate-400 opacity-0 group-hover:opacity-100"}`} />
              </button>
            ))}
          </nav>
        </div>

        {/* Active Tab Panel (3 columns) */}
        <div className="lg:col-span-3 glass-card rounded-2xl p-6 shadow-xl min-h-[500px]">
          {activeTab === "summary" && <ExecutiveSummaryTab data={executiveSummary} />}
          {activeTab === "ats" && <ATSScoringTab data={atsScoring} />}
          {activeTab === "match" && <JobMatchTab data={jobMatch} />}
          {activeTab === "roadmap" && <LearningRoadmapTab data={learningRoadmap} />}
          {activeTab === "interview" && <MockInterviewTab data={mockInterview} />}
          {activeTab === "cover-letter" && (
            <CoverLetterTab
              data={coverLetter}
              jobTitle={jobTitle}
              jobDescription={jobDescription}
              onUpdateCoverLetter={onUpdateCoverLetter}
            />
          )}
        </div>
      </div>

      {/* ========================================================== */}
      {/* SPECIAL PRINT-TEMPLATE (Visible only during browser print) */}
      {/* ========================================================== */}
      <div className="hidden print:block space-y-12 text-slate-950 bg-white p-4 font-sans text-sm">
        {/* Print Header */}
        <div className="border-b-2 border-slate-900 pb-6 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">CAREERPILOT AI</h1>
            <p className="text-xs font-bold tracking-wider text-slate-500 uppercase mt-1">
              Automated Resume Evaluation & Fit Analysis
            </p>
          </div>
          <div className="text-right text-xs text-slate-500">
            <p className="font-bold text-slate-700">Target Role: {jobTitle}</p>
            <p>Date: July 3, 2026</p>
          </div>
        </div>

        {/* SECTION 1: Executive Summary */}
        <section className="space-y-4 break-after-page">
          <h2 className="text-xl font-bold border-b border-slate-300 pb-1 text-slate-900 flex justify-between">
            <span>1. Executive Summary & Fit Score</span>
            <span className="text-indigo-600 font-extrabold">{executiveSummary.overallMatchScore}/100</span>
          </h2>
          <p className="leading-relaxed whitespace-pre-line text-slate-800">{executiveSummary.summary}</p>
          
          <div className="grid grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <h3 className="font-bold text-emerald-800 text-xs uppercase tracking-wider">Standout Strengths:</h3>
              <ul className="list-disc pl-4 space-y-1 text-xs">
                {executiveSummary.strengths.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-rose-800 text-xs uppercase tracking-wider">Critical Growth Areas:</h3>
              <ul className="list-disc pl-4 space-y-1 text-xs">
                {executiveSummary.growthAreas.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 space-y-2">
            <h3 className="font-bold text-slate-700 text-xs uppercase tracking-wider">3-Month Strategy:</h3>
            <ol className="list-decimal pl-4 space-y-1.5 text-xs">
              {executiveSummary.strategicPlan.map((step, i) => (
                <li key={i} className="leading-relaxed">{step}</li>
              ))}
            </ol>
          </div>
        </section>

        {/* SECTION 2: ATS Scoring & Formatting */}
        <section className="space-y-4 break-after-page">
          <h2 className="text-xl font-bold border-b border-slate-300 pb-1 text-slate-900 flex justify-between">
            <span>2. ATS Parser Compatibility</span>
            <span className="text-slate-700 font-extrabold">{atsScoring.atsScore}%</span>
          </h2>
          <p className="text-xs text-slate-500">
            Structural audit warnings identified by automated parsed schemas:
          </p>
          
          <div className="space-y-3">
            {atsScoring.formattingIssues.map((issue, i) => (
              <div key={i} className="border-l-2 border-slate-400 pl-4 space-y-1">
                <p className="font-bold text-slate-900 text-xs">Issue: {issue.issue} ({issue.severity.toUpperCase()})</p>
                <p className="text-xs text-slate-700">Recommended Fix: {issue.fix}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 space-y-2">
            <h3 className="font-bold text-slate-700 text-xs uppercase tracking-wider">Optimization Bulletins:</h3>
            <ul className="list-disc pl-4 space-y-1 text-xs">
              {atsScoring.resumeOptimizationTips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* SECTION 3: Job Match & Skill Keywords */}
        <section className="space-y-4 break-after-page">
          <h2 className="text-xl font-bold border-b border-slate-300 pb-1 text-slate-900">
            3. Keyword Matching & Taxonomy
          </h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="font-bold text-emerald-800 text-xs uppercase tracking-wider">Matched Skills found in Resume:</h3>
              <div className="flex flex-wrap gap-1">
                {jobMatch.matchedSkills.map((s, i) => (
                  <span key={i} className="border border-slate-300 px-2 py-0.5 rounded text-[10px] font-mono">{s}</span>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-rose-800 text-xs uppercase tracking-wider">Missing Keywords required by Job:</h3>
              <div className="flex flex-wrap gap-1">
                {jobMatch.missingKeywords.map((k, i) => (
                  <span key={i} className="border border-slate-300 px-2 py-0.5 rounded text-[10px] font-mono">{k}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 space-y-2">
            <h3 className="font-bold text-slate-700 text-xs uppercase tracking-wider">Relevance Breakdown:</h3>
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-400">
                  <th className="py-2">Category</th>
                  <th className="py-2 text-right">Alignment Score</th>
                </tr>
              </thead>
              <tbody>
                {jobMatch.relevanceScoring.map((item, i) => (
                  <tr key={i} className="border-b border-slate-200">
                    <td className="py-1.5">{item.category}</td>
                    <td className="py-1.5 text-right font-bold">{item.score}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 4: Learning Roadmap */}
        <section className="space-y-4 break-after-page">
          <h2 className="text-xl font-bold border-b border-slate-300 pb-1 text-slate-900">
            4. Tailored Learning Roadmap
          </h2>
          <div className="space-y-4">
            {learningRoadmap.roadmapSteps.map((step, i) => (
              <div key={i} className="space-y-2">
                <h3 className="font-bold text-slate-900 text-xs">
                  Step {i+1}: {step.topic} ({step.estimatedWeeks} Weeks)
                </h3>
                <p className="text-xs text-slate-600">Acquired Competencies: {step.skillsAcquired.join(", ")}</p>
                <div className="text-xs text-indigo-950">
                  <span className="font-semibold">Recommended courses:</span>{" "}
                  {step.courses.map((c) => `${c.title} (${c.provider})`).join(" | ")}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: Mock Interview Questions */}
        <section className="space-y-4 break-after-page">
          <h2 className="text-xl font-bold border-b border-slate-300 pb-1 text-slate-900">
            5. Tailored Interview Prep Questions
          </h2>
          <div className="space-y-4">
            {mockInterview.interviewQuestions.map((q, i) => (
              <div key={i} className="space-y-1">
                <p className="font-bold text-xs text-slate-900">Q{i+1}. [{q.type}] {q.question}</p>
                <p className="text-[11px] text-slate-600 leading-relaxed italic">Objective: {q.rationale}</p>
                <p className="text-[11px] text-slate-700">
                  <span className="font-bold">Key aspects to include:</span> {q.idealAnswerBulletPoints.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6: Cover Letter */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold border-b border-slate-300 pb-1 text-slate-900">
            6. Tailored Professional Cover Letter
          </h2>
          <div className="p-4 border border-slate-200 rounded whitespace-pre-wrap font-mono text-xs text-slate-800 leading-relaxed bg-slate-50/50">
            {coverLetter.coverLetter}
          </div>
        </section>

        {/* Footer */}
        <div className="pt-8 border-t border-slate-300 text-center text-[10px] text-slate-400">
          CareerPilot AI Evaluation Report — All Rights Reserved 2026.
        </div>
      </div>

      {/* Export & Print Options Modal */}
      {showExportModal && (
        <div id="export-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in print:hidden">
          <div className="relative w-full max-w-lg bg-[#0e111a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/5">
              <div className="flex items-center gap-2">
                <Printer className="w-5 h-5 text-indigo-400" />
                <h3 className="text-sm font-bold text-white font-display">Export & Print Evaluation</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowExportModal(false)}
                className="p-1 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {/* Iframe Notice */}
              <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-xl p-4 flex gap-3 text-xs leading-relaxed text-slate-300">
                <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold text-indigo-300">Editor Frame Detection Notice</p>
                  <p>
                    Browsers restrict direct printing within embedded preview panels. For the absolute best PDF export, please choose one of the reliable methods below.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {/* Option 1: Standalone Tab */}
                <a
                  href={window.location.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between p-4 bg-white/5 hover:bg-indigo-500/10 border border-white/10 hover:border-indigo-500/20 rounded-xl transition group text-left"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5 font-display">
                      <span>1. Open in Standalone Tab</span>
                      <ExternalLink className="w-3.5 h-3.5 text-indigo-400 opacity-50 group-hover:opacity-100 transition-opacity" />
                    </span>
                    <p className="text-[11px] text-slate-400">
                      Launches this report outside the editor, unlocking the browser's native print-to-PDF engine.
                    </p>
                  </div>
                  <span className="text-xs text-indigo-400 font-bold shrink-0 font-mono">Recommended</span>
                </a>

                {/* Option 2: Standalone HTML */}
                <button
                  type="button"
                  onClick={() => {
                    downloadHtmlReport();
                    setShowExportModal(false);
                  }}
                  className="w-full flex items-start justify-between p-4 bg-white/5 hover:bg-indigo-500/10 border border-white/10 hover:border-indigo-500/20 rounded-xl transition group text-left cursor-pointer"
                >
                  <div className="space-y-1 flex-1">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5 font-display">
                      <Download className="w-3.5 h-3.5 text-indigo-400" />
                      <span>2. Download Offline HTML Document</span>
                    </span>
                    <p className="text-[11px] text-slate-400">
                      Saves a beautifully pre-styled standalone file on your device. Open it anytime to print or view.
                    </p>
                  </div>
                  <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded font-bold shrink-0">Flawless</span>
                </button>

                {/* Option 3: Clean Markdown */}
                <button
                  type="button"
                  onClick={() => {
                    downloadMarkdownReport();
                    setShowExportModal(false);
                  }}
                  className="w-full flex items-start justify-between p-4 bg-white/5 hover:bg-indigo-500/10 border border-white/10 hover:border-indigo-500/20 rounded-xl transition group text-left cursor-pointer"
                >
                  <div className="space-y-1 flex-1">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5 font-display">
                      <FileText className="w-3.5 h-3.5 text-indigo-400" />
                      <span>3. Download Markdown (.md) Report</span>
                    </span>
                    <p className="text-[11px] text-slate-400">
                      A cleanly structured, highly readable textual archive of your entire 6-agent report.
                    </p>
                  </div>
                  <span className="text-[10px] bg-slate-800 border border-white/5 text-slate-400 px-2 py-0.5 rounded font-bold shrink-0 font-mono">MD</span>
                </button>

                {/* Option 4: Direct Print Try */}
                <button
                  type="button"
                  onClick={() => {
                    triggerNativePrint();
                    setShowExportModal(false);
                  }}
                  className="w-full flex items-start justify-between p-4 bg-white/5 hover:bg-indigo-500/10 border border-white/10 hover:border-indigo-500/20 rounded-xl transition group text-left cursor-pointer"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5 font-display">
                      <Printer className="w-3.5 h-3.5 text-indigo-400" />
                      <span>4. Try Direct Print Dialog anyway</span>
                    </span>
                    <p className="text-[11px] text-slate-400">
                      Attempts to trigger the window print system directly within this current window.
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-white/5 border-t border-white/10 flex justify-end">
              <button
                type="button"
                onClick={() => setShowExportModal(false)}
                className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl border border-white/5 transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
