import { BookOpen, ExternalLink, Clock, Sparkles, GraduationCap } from "lucide-react";
import { LearningRoadmap } from "../types";

interface LearningRoadmapTabProps {
  data: LearningRoadmap;
}

export default function LearningRoadmapTab({ data }: LearningRoadmapTabProps) {
  const { roadmapSteps } = data;

  // Render provider icons/logos beautifully
  const getProviderBadgeColor = (provider: string) => {
    switch (provider.toLowerCase()) {
      case "coursera":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "udemy":
        return "bg-purple-500/10 text-purple-400 border-purple-500/20";
      case "edx":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      case "youtube":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      default:
        return "bg-white/5 text-slate-300 border-white/10";
    }
  };

  return (
    <div id="learning-roadmap-panel" className="space-y-8 animate-fade-in">
      {/* Introduction Card */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950/40 text-white rounded-2xl p-6 border border-white/10 shadow-lg flex items-center justify-between gap-4 backdrop-blur-md">
        <div className="space-y-1">
          <h3 className="text-lg font-bold flex items-center gap-2 font-display">
            <GraduationCap className="w-5 h-5 text-indigo-400" />
            AI-Driven Educational Roadmap
          </h3>
          <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
            This learning path is dynamically curated to bridge the missing skill keywords identified in your resume analysis. Click the search course links to instantly inspect relevant tutorials.
          </p>
        </div>
        <div className="hidden sm:block p-3 bg-white/5 rounded-full border border-white/10 shrink-0">
          <BookOpen className="w-6 h-6 text-indigo-300" />
        </div>
      </div>

      {/* Steps list */}
      <div className="space-y-6">
        {roadmapSteps.length > 0 ? (
          roadmapSteps.map((step, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/15 transition-all shadow-xl space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div className="flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold text-sm flex items-center justify-center shrink-0 font-mono">
                    {index + 1}
                  </span>
                  <div>
                    <h4 className="text-base font-bold text-white font-display">{step.topic}</h4>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {step.skillsAcquired.map((skill, skillIdx) => (
                        <span
                          key={skillIdx}
                          className="bg-white/10 text-slate-200 px-2 py-0.5 rounded text-[10px] font-semibold border border-white/5"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg shrink-0 w-fit text-xs font-semibold text-slate-300">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Est. {step.estimatedWeeks} Weeks</span>
                </div>
              </div>

              {/* Recommended Courses list */}
              <div className="space-y-3">
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-indigo-400" />
                  Recommended Study Materials
                </h5>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {step.courses.map((course, courseIdx) => (
                    <a
                      key={courseIdx}
                      href={course.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-white/5 hover:bg-indigo-500/10 border border-white/10 hover:border-indigo-500/20 rounded-xl p-4 transition-all duration-200 flex justify-between items-start text-left"
                    >
                      <div className="space-y-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border inline-block ${getProviderBadgeColor(course.provider)}`}>
                          {course.provider}
                        </span>
                        <p className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors line-clamp-2 leading-relaxed">
                          {course.title}
                        </p>
                      </div>
                      <span className="p-1.5 text-slate-500 group-hover:text-indigo-400 transition-colors shrink-0">
                        <ExternalLink className="w-4 h-4" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-white/5 rounded-2xl border border-dashed border-white/10">
            <BookOpen className="w-8 h-8 text-slate-500 mx-auto mb-2" />
            <p className="text-sm text-slate-400">No learning roadmap steps required. Your profile fits perfectly!</p>
          </div>
        )}
      </div>
    </div>
  );
}
