import React, { useState } from "react";
import { MessageSquare, Award, AlertCircle, HelpCircle, ArrowRight, Play, Loader, Send, ChevronDown, ChevronUp } from "lucide-react";
import { MockInterview, InterviewQuestion, InterviewScoreResponse } from "../types";

interface MockInterviewTabProps {
  data: MockInterview;
}

export default function MockInterviewTab({ data }: MockInterviewTabProps) {
  const { interviewQuestions } = data;

  const [activeQuestionId, setActiveQuestionId] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: string }>({});
  const [scoringLoading, setScoringLoading] = useState<{ [key: number]: boolean }>({});
  const [scores, setScores] = useState<{ [key: number]: InterviewScoreResponse }>({});
  const [scoringErrors, setScoringErrors] = useState<{ [key: number]: string }>({});

  const handleToggleQuestion = (id: number) => {
    if (activeQuestionId === id) {
      setActiveQuestionId(null);
    } else {
      setActiveQuestionId(id);
    }
  };

  const handleAnswerChange = (id: number, text: string) => {
    setUserAnswers((prev) => ({ ...prev, [id]: text }));
  };

  const handleScoreAnswer = async (questionItem: InterviewQuestion) => {
    const id = questionItem.id;
    const answer = userAnswers[id] || "";
    if (!answer.trim()) return;

    setScoringLoading((prev) => ({ ...prev, [id]: true }));
    setScoringErrors((prev) => ({ ...prev, [id]: "" }));

    try {
      const response = await fetch("/api/mock-interview/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: questionItem.question,
          idealAnswerBulletPoints: questionItem.idealAnswerBulletPoints,
          userAnswer: answer,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to score answer. Please try again.");
      }

      const result: InterviewScoreResponse = await response.json();
      setScores((prev) => ({ ...prev, [id]: result }));
    } catch (err: any) {
      setScoringErrors((prev) => ({ ...prev, [id]: err.message || "Something went wrong." }));
    } finally {
      setScoringLoading((prev) => ({ ...prev, [id]: false }));
    }
  };

  return (
    <div id="mock-interview-panel" className="space-y-6 animate-fade-in">
      {/* Intro Header */}
      <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
        <h3 className="text-sm font-bold text-white flex items-center gap-1.5 font-display">
          <MessageSquare className="w-5 h-5 text-indigo-400 font-bold" />
          Interactive Mock Interview Panel
        </h3>
        <p className="text-xs text-slate-400 mt-1 leading-relaxed">
          Prepare with 5 targeted interview questions generated precisely for this job title and your resume. Type your professional answer, click "Submit for Scoring", and get a granular evaluation score out of 10.
        </p>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {interviewQuestions.map((q, idx) => {
          const isActive = activeQuestionId === q.id;
          const answerText = userAnswers[q.id] || "";
          const isLoading = scoringLoading[q.id] || false;
          const scoreResult = scores[q.id];
          const hasError = scoringErrors[q.id];

          return (
            <div
              key={q.id}
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                isActive ? "border-indigo-500/30 bg-white/5 shadow-[0_0_15px_rgba(99,102,241,0.15)]" : "border-white/10 hover:border-white/15 bg-white/5 shadow-xl"
              }`}
            >
              {/* Question Clickable Accordion Bar */}
              <button
                type="button"
                onClick={() => handleToggleQuestion(q.id)}
                className="w-full text-left px-6 py-4 flex justify-between items-center gap-4 cursor-pointer hover:bg-white/5"
              >
                <div className="flex gap-3 items-center">
                  <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded font-mono">
                    Q{idx + 1}
                  </span>
                  <span className="text-xs font-bold text-indigo-300 uppercase tracking-widest">{q.type}</span>
                  <span className="text-sm font-bold text-white line-clamp-1 font-display">{q.question}</span>
                </div>
                <div>{isActive ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}</div>
              </button>

              {/* Collapsed/Expanded Content */}
              {isActive && (
                <div className="px-6 pb-6 pt-2 border-t border-white/10 bg-black/10 space-y-5 animate-fade-in">
                  {/* Question Prompt */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold text-slate-400">Interview Question:</span>
                    <p className="text-base font-semibold text-white leading-relaxed bg-[#0c0e14] p-4 rounded-xl border border-white/10 shadow-md">
                      "{q.question}"
                    </p>
                  </div>

                  {/* Rationale Info */}
                  <div className="text-xs text-slate-300 flex gap-2 items-start bg-indigo-500/5 border border-indigo-500/15 p-3.5 rounded-xl">
                    <HelpCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-indigo-300">Interviewer Rationale:</span> {q.rationale}
                    </div>
                  </div>

                  {/* Answer Box */}
                  <div className="space-y-2">
                    <label htmlFor={`answer-input-${q.id}`} className="block text-xs font-bold text-slate-300">
                      Your Practiced Answer:
                    </label>
                    <textarea
                      id={`answer-input-${q.id}`}
                      rows={5}
                      placeholder="Type your practiced response here... Tip: For Behavioral questions, use the STAR format (Situation, Task, Action, Result)."
                      value={answerText}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                      className="w-full px-4 py-3 bg-black/25 glass-input rounded-xl text-sm text-white placeholder-slate-500"
                    />
                  </div>

                  {/* Action Controls */}
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-[11px] text-slate-500 font-mono">
                      {answerText.trim().split(/\s+/).filter(Boolean).length} words typed.
                    </span>

                    <button
                      type="button"
                      disabled={isLoading || !answerText.trim()}
                      onClick={() => handleScoreAnswer(q)}
                      className={`px-5 py-2.5 rounded-lg text-xs font-bold text-white flex items-center gap-2 transition cursor-pointer ${
                        isLoading || !answerText.trim()
                          ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5"
                          : "bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/15"
                      }`}
                    >
                      {isLoading ? (
                        <>
                          <Loader className="w-3.5 h-3.5 animate-spin" />
                          <span>Mentor Reviewing...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Submit for AI Scoring</span>
                        </>
                      )}
                    </button>
                  </div>

                  {hasError && (
                    <div className="bg-rose-500/10 text-rose-400 p-3 rounded-lg text-xs border border-rose-500/20 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      <span>{hasError}</span>
                    </div>
                  )}

                  {/* Evaluation Result */}
                  {scoreResult && !isLoading && (
                    <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-5 space-y-4 shadow-xl mt-4 animate-fade-in">
                      {/* Score Indicator */}
                      <div className="flex items-center gap-4 pb-4 border-b border-emerald-500/10">
                        <div className="w-14 h-14 bg-emerald-500 text-slate-950 font-extrabold text-xl rounded-full flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                          {scoreResult.score}/10
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white flex items-center gap-1.5 font-display">
                            <Award className="w-4 h-4 text-emerald-400" />
                            AI Coach Evaluation feedback
                          </h4>
                          <p className="text-xs text-slate-300 leading-relaxed mt-0.5">
                            {scoreResult.feedback}
                          </p>
                        </div>
                      </div>

                      {/* Strengths & Improvements */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="space-y-2 bg-emerald-500/5 p-4 rounded-lg border border-emerald-500/15">
                          <span className="font-bold text-emerald-400">Key Strengths in your answer:</span>
                          <ul className="space-y-1.5 text-slate-300 pl-1">
                            {scoreResult.strengths.map((st, sidx) => (
                              <li key={sidx} className="flex gap-1.5 items-start">
                                <span className="text-emerald-400">✓</span>
                                <span>{st}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-2 bg-white/5 p-4 rounded-lg border border-white/10">
                          <span className="font-bold text-indigo-300">Growth & Improvements:</span>
                          <ul className="space-y-1.5 text-slate-300 pl-1">
                            {scoreResult.improvements.map((imp, iidx) => (
                              <li key={iidx} className="flex gap-1.5 items-start">
                                <span className="text-indigo-400">•</span>
                                <span>{imp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Suggested Terminology */}
                      <div className="space-y-2 pt-2 text-xs">
                        <span className="font-bold text-slate-400">Try incorporating these professional phrases next time:</span>
                        <div className="flex flex-wrap gap-2">
                          {scoreResult.suggestedPhrases.map((phrase, pidx) => (
                            <span
                              key={pidx}
                              className="bg-white/10 hover:bg-white/15 text-slate-200 border border-white/5 px-2.5 py-1 rounded text-[11px] font-mono inline-block transition-colors"
                            >
                              "{phrase}"
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
