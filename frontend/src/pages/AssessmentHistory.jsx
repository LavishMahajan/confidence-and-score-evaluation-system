// import { useEffect, useState } from "react";
// import { getAssessmentHistory } from "../api/assessmentApi";
// import PerformanceChart from "../components/PerformanceChart";

// export default function AssessmentHistory() {
//   const token = localStorage.getItem("access_token");
//   const [history, setHistory] = useState([]);

//   useEffect(() => {
//     getAssessmentHistory(token).then(setHistory);
//   }, [token]);

//   return (
//     <div className="min-h-screen bg-gray-100 p-8">
//       <h1 className="text-3xl font-bold mb-6">My Assessment Report</h1>

//       {history.map((item) => (
//         <div
//           key={item.id}
//           className="bg-white p-6 mb-6 rounded-xl shadow"
//         >
//           <h2 className="text-xl font-semibold">
//             {item.subject} ({item.assessment_type})
//           </h2>

//           <p className="text-gray-600">
//             Difficulty: {item.difficulty}
//           </p>

//           <p className="mt-2 font-bold">
//             Score: {item.score}
//           </p>

//           <div className="mt-4">
//             <PerformanceChart analysis={item.analysis} />
//           </div>

//           <div className="mt-4 text-gray-700">
//             <b>AI Feedback:</b>
//             <p>{item.analysis_text}</p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { getAssessmentHistory } from "../api/assessmentApi";
import PerformanceChart from "../components/PerformanceChart";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css"; // Required for math styling

export default function AssessmentHistory() {
  const token = localStorage.getItem("access_token");
  const [history, setHistory] = useState([]);
  const [expandedRoadmap, setExpandedRoadmap] = useState(null);

  useEffect(() => {
    getAssessmentHistory(token).then((data) => {
      console.log("Fetched History:", data);
      setHistory(data);
    });
  }, [token]);

  const getDifficultyColor = (level) => {
    const l = level?.toLowerCase();
    if (l === "easy")
      return "bg-green-500/10 text-green-400 border-green-500/20";
    if (l === "hard") return "bg-red-500/10 text-red-400 border-red-500/20";
    return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-12 relative">
      <div className="max-w-4xl mx-auto relative z-10">
        <header className="mb-10">
          <h1 className="text-4xl font-extrabold bg-linear-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
            Assessment Reports
          </h1>
        </header>

        <div className="space-y-8">
          {history.map((item) => {
            // Using item._id as per your MongoDB document structure
            const voiceData = item.voice_analysis || item.voice_feedback;
            const roadmapData =
              item.growth_roadmap || item.study_roadmap || item.roadmap;
            const currentId = item._id;
            const hasVoice = !!voiceData;
            const hasRoadmap =
              roadmapData &&
              (Array.isArray(roadmapData)
                ? roadmapData.length > 0
                : roadmapData.length > 5);

            return (
              <div
                key={currentId}
                className="bg-slate-900/80 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl"
              >
                {/* Header */}
                <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/40">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-teal-500 to-blue-600 flex items-center justify-center text-slate-950 text-xl font-bold">
                      {item.subject?.charAt(0)}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">{item.subject}</h2>
                      <p className="text-xs text-slate-500 uppercase tracking-widest">
                        {item.assessment_type} •{" "}
                        {item.created_at?.$date
                          ? new Date(item.created_at.$date).toLocaleDateString()
                          : "Recent"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${getDifficultyColor(item.difficulty)}`}
                    >
                      {item.difficulty}
                    </span>
                    <div className="px-4 py-1 bg-slate-800 rounded-full text-sm font-black">
                      Score: {item.score}
                    </div>
                  </div>
                </div>

                <div className="p-6 lg:p-8 space-y-6">
                  <div className="grid lg:grid-cols-5 gap-8">
                    {/* Left: Chart */}
                    <div className="lg:col-span-2 bg-slate-950/50 p-4 rounded-2xl border border-slate-800">
                      <PerformanceChart analysis={item.analysis} />
                    </div>

                    {/* Right: Feedback & Voice */}
                    <div className="lg:col-span-3 space-y-4">
                      <div className="flex items-center gap-2 text-teal-400">
                        <span className="text-xl">🤖</span>
                        <h3 className="text-lg font-bold">AI Analysis</h3>
                      </div>

                      {/* Math-Enabled Markdown for Analysis Text */}
                      <div className="text-slate-300 text-sm italic bg-slate-800/30 p-4 rounded-xl border border-slate-700/50">
                        <ReactMarkdown
                          remarkPlugins={[remarkMath]}
                          rehypePlugins={[rehypeKatex]}
                        >
                          {item.analysis_text}
                        </ReactMarkdown>
                      </div>

                      {/* Voice Analysis Box */}
                      {hasVoice && (
                        <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-xl">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-blue-400 font-bold text-xs uppercase tracking-tighter">
                              🎙️ Oral Response
                            </span>
                            <span className="text-blue-400 font-black text-xs">
                              {item.voice_feedback.score}%
                            </span>
                          </div>
                          <p className="text-slate-400 text-xs">
                            {item.voice_feedback.feedback}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 🚀 Roadmap Toggle */}
                  {hasRoadmap && (
                    <div className="border-t border-slate-800 pt-6">
                      <button
                        onClick={() =>
                          setExpandedRoadmap(
                            expandedRoadmap === currentId ? null : currentId,
                          )
                        }
                        className="w-full flex items-center justify-between p-4 bg-slate-950/50 rounded-xl border border-slate-800 hover:border-teal-500/30 transition-all"
                      >
                        <span className="font-bold text-sm text-slate-300">
                          🚀 {expandedRoadmap === currentId ? "Hide" : "View"}{" "}
                          7-Day Growth Plan
                        </span>
                        <span
                          className={
                            expandedRoadmap === currentId ? "rotate-180" : ""
                          }
                        >
                          ▼
                        </span>
                      </button>

                      {expandedRoadmap === currentId && (
                        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                          {roadmapData.map((step, i) => (
                            <div
                              key={i}
                              className="p-4 bg-slate-900 border border-slate-800 rounded-xl flex gap-4"
                            >
                              <div className="w-8 h-8 shrink-0 bg-teal-500/10 rounded-lg flex items-center justify-center text-teal-500 text-xs font-black border border-teal-500/20">
                                {i + 1}
                              </div>
                              <div>
                                <h5 className="text-xs font-bold text-slate-200">
                                  {step.topic}
                                </h5>
                                <p className="text-[10px] text-slate-500 leading-tight mt-1">
                                  {step.resource}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-up { animation: fadeInUp 0.6s ease-out forwards; }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `,
        }}
      />
    </div>
  );
}
