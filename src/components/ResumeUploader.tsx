import React, { useState, useRef } from "react";
import { Upload, FileText, Sparkles, AlertCircle, HelpCircle, FileCheck } from "lucide-react";
import { SAMPLE_JOB_TITLE, SAMPLE_JOB_DESCRIPTION, SAMPLE_RESUME } from "../sampleData";

interface ResumeUploaderProps {
  onAnalyze: (jobTitle: string, jobDescription: string, resumeText: string) => void;
  isLoading: boolean;
}

export default function ResumeUploader({ onAnalyze, isLoading }: ResumeUploaderProps) {
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [fileName, setFileName] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [localPathInput, setLocalPathInput] = useState("");
  const [showPathHelp, setShowPathHelp] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      setResumeText(text);
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleLoadSample = () => {
    setJobTitle(SAMPLE_JOB_TITLE);
    setJobDescription(SAMPLE_JOB_DESCRIPTION);
    setResumeText(SAMPLE_RESUME);
    setFileName("sample_senior_fullstack_resume.txt");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobTitle.trim()) return;
    if (!resumeText.trim()) return;
    onAnalyze(jobTitle.trim(), jobDescription.trim(), resumeText.trim());
  };

  // Helper to handle user entering local path directly
  const handleLocalPathLoad = () => {
    if (!localPathInput.trim()) return;
    // Show a helpful explanation that browser sandboxes cannot read local computer drives directly
    setShowPathHelp(true);
    // Auto populate sample so the flow works seamlessly or give instructions
    setFileName(localPathInput.split(/[/\\]/).pop() || "test_resume.txt");
    setResumeText(SAMPLE_RESUME);
  };

  return (
    <div id="resume-uploader-container" className="max-w-4xl mx-auto glass-card rounded-2xl shadow-xl overflow-hidden animate-fade-in">
      {/* Header Banner */}
      <div className="border-b border-white/10 backdrop-blur-md bg-white/5 px-8 py-6 text-white">
        <span className="text-xs font-semibold tracking-wider text-indigo-400 uppercase">Interactive Career Suite</span>
        <h2 className="text-2xl font-bold tracking-tight mt-1 text-white font-display">Let's analyze your Career Fit</h2>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        {/* Job Title */}
        <div className="space-y-2">
          <label htmlFor="job-title-input" className="block text-sm font-semibold text-slate-300">
            Target Job Title <span className="text-red-400">*</span>
          </label>
          <input
            id="job-title-input"
            type="text"
            required
            placeholder="e.g. Senior Software Engineer"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            className="w-full glass-input px-4 py-3 rounded-xl text-sm transition-all text-white placeholder-slate-500"
          />
        </div>

        {/* Job Description (Optional) */}
        <div className="space-y-2">
          <label htmlFor="job-desc-input" className="block text-sm font-semibold text-slate-300">
            Job Description <span className="text-slate-500 font-normal">(optional)</span>
          </label>
          <textarea
            id="job-desc-input"
            rows={4}
            placeholder="Paste the target job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="w-full glass-input px-4 py-3 rounded-xl text-sm transition-all text-white placeholder-slate-500 resize-y min-h-[100px]"
          />
        </div>

        {/* Resume Content (File Uploader only) */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-slate-300">
            Resume Attachment <span className="text-red-500">*</span>
          </label>

          {/* Drag & Drop Area */}
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
              dragActive
                ? "border-indigo-500 bg-indigo-500/10"
                : fileName
                ? "border-emerald-500 bg-emerald-500/5 hover:bg-emerald-500/10"
                : "border-white/15 bg-white/5 hover:bg-white/10"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.md,.pdf,.docx"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="flex flex-col items-center justify-center space-y-2">
              {fileName ? (
                <div className="p-3 bg-emerald-500/10 rounded-full text-emerald-400 animate-pulse">
                  <FileCheck className="w-8 h-8" />
                </div>
              ) : (
                <div className="p-3 bg-white/10 rounded-full text-slate-400">
                  <Upload className="w-8 h-8" />
                </div>
              )}
              
              <div className="text-sm font-medium text-slate-200">
                {fileName ? (
                  <span className="text-emerald-400 font-semibold">{fileName} Loaded</span>
                ) : (
                  <span>Drag and drop your resume file, or <span className="text-indigo-400 hover:text-indigo-300 underline font-semibold">browse files</span></span>
                )}
              </div>
              <p className="text-xs text-slate-500">
                Supports TXT, MD, PDF, or DOCX text format.
              </p>
            </div>
          </div>
        </div>

        {/* Submit button */}
        <div className="pt-4 space-y-4">
          <button
            id="analyze-career-fit-btn"
            type="submit"
            disabled={isLoading || !jobTitle.trim() || !resumeText.trim()}
            className={`w-full py-4 rounded-xl text-white font-bold flex items-center justify-center gap-2.5 shadow-lg transition-all ${
              isLoading || !jobTitle.trim() || !resumeText.trim()
                ? "bg-slate-800 text-slate-500 cursor-not-allowed shadow-none border border-white/5"
                : "bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/15 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Analyzing Career Fit... This takes ~15-20s (6 Agents running in parallel)</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-white animate-pulse" />
                <span className="text-lg font-display">Analyze Career Fit</span>
              </>
            )}
          </button>

          {/* Unobtrusive Sample Data Loader */}
          {!isLoading && (
            <p className="text-center text-xs text-slate-500">
              No resume files on hand?{" "}
              <button
                type="button"
                onClick={handleLoadSample}
                className="text-indigo-400 hover:text-indigo-300 font-semibold hover:underline"
              >
                Click here to auto-fill sample data for demo
              </button>
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
