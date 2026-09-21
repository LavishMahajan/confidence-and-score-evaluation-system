// import PerformanceChart from "./PerformanceChart";

// export default function AssessmentResult({ result }) {
//   return (
//     <div className="card bg-slate-800 flex justify-center gap-4 rounded-xl shadow-xl shadow-slate-300">
//       <h2 className="text-xl font-bold text-center text-teal-600">Result</h2>
//       <p className="text-xl font-bold text-center text-teal-600">
//         <b>Score:</b> {result.score}
//       </p>

//       <PerformanceChart analysis={result.analysis} />

//       <h3 className="text-xl font-bold text-center text-teal-600 my-2">
//         AI Feedback
//       </h3>
//       <p className="text-md font-semibold text-center text-teal-600 px-12 py-4 mx-4 my-2">
//         {result.analysis_text}
//       </p>
//     </div>
//   );
// }

import PerformanceChart from "./PerformanceChart";

export default function AssessmentResult({ result }) {
  // Extract roadmap from result (coming from our updated backend)
  const roadmap = result.study_roadmap || [];

  return (
    <div className="w-full max-w-4xl mx-auto mt-10 animate-fade-in-up pb-20">
      <div className="bg-slate-900/90 backdrop-blur-2xl border border-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden">
        {/* Top Header & Score Circle */}
        <div className="p-10 text-center border-b border-slate-800 bg-slate-900/50">
          <h2 className="text-3xl font-extrabold bg-linear-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent mb-6">
            Assessment Complete
          </h2>

          <div className="relative inline-flex items-center justify-center p-1 rounded-full bg-linear-to-tr from-teal-500 to-blue-600 shadow-lg shadow-teal-500/20">
            <div className="bg-slate-900 rounded-full w-32 h-32 flex flex-col items-center justify-center border-4 border-slate-900">
              <span className="text-4xl font-black text-white">
                {result.score}
              </span>
              <span className="text-[10px] uppercase tracking-tighter text-slate-500 font-bold">
                Total Score
              </span>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12">
          {/* Main Grid for Chart and Feedback */}
          <div className="grid lg:grid-cols-2 gap-10 mb-12">
            {/* Chart Section */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="text-xl">📊</span>
                <h3 className="text-lg font-bold text-slate-200">
                  Performance Breakdown
                </h3>
              </div>
              <div className="bg-slate-950/50 p-6 rounded-3xl border border-slate-800 shadow-inner h-full flex items-center">
                <PerformanceChart analysis={result.analysis} />
              </div>
            </div>

            {/* AI Feedback Section */}
            <div className="relative group h-full">
              <div className="absolute -inset-1 bg-linear-to-r from-teal-500/20 to-blue-500/20 rounded-3xl blur opacity-75"></div>
              <div className="relative bg-slate-900 border border-slate-700/50 p-8 rounded-3xl h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-teal-500/20 flex items-center justify-center">
                    <span className="text-sm">🤖</span>
                  </div>
                  <h3 className="text-xl font-bold text-teal-400">
                    AI Insights
                  </h3>
                </div>
                <p className="text-slate-300 leading-relaxed text-md font-medium italic">
                  "{result.analysis_text}"
                </p>
              </div>
            </div>
          </div>

          {/* 🎤 NEW: Voice/Oral Evaluation Section */}
          {result.voice_feedback && (
            <div className="mb-12 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="text-7xl">🎙️</span>
              </div>
              <div className="bg-linear-to-br from-slate-900 to-slate-950 border border-slate-800 p-8 rounded-4xl shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                      <span className="text-blue-400 text-lg">🗣️</span>
                    </div>
                    <h3 className="text-xl font-black text-white italic tracking-tight">Conceptual Speech Analysis</h3>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] font-black uppercase text-slate-500 tracking-widest">Accuracy</span>
                    <span className="text-2xl font-black text-teal-400">{result.voice_feedback.score}%</span>
                  </div>
                </div>
                <div className="relative p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
                  <span className="absolute -top-2 -left-1 text-4xl text-teal-500/20 font-serif">“</span>
                  <p className="text-slate-300 leading-relaxed italic relative z-10">
                    {result.voice_feedback.feedback}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 🚀 7-Day Growth Roadmap Section */}
          {roadmap.length > 0 && (
            <div className="mt-16 border-t border-slate-800 pt-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-teal-500/10 rounded-2xl border border-teal-500/20">
                  <span className="text-2xl">🚀</span>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white italic">
                    Your 7-Day Growth Plan
                  </h3>
                  <p className="text-slate-500 text-sm tracking-wide uppercase font-bold">
                    Custom AI Learning Path
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {roadmap.map((step, i) => (
                  <div
                    key={i}
                    className="group relative flex gap-6 p-6 rounded-2xl bg-slate-950/30 border border-slate-800 hover:border-teal-500/40 transition-all duration-300"
                  >
                    {/* Day Number Badge */}
                    <div className="shrink-0 w-14 h-14 rounded-2xl bg-slate-900 border border-slate-700 flex flex-col items-center justify-center group-hover:scale-110 group-hover:bg-teal-500 transition-all duration-300">
                      <span className="text-[10px] uppercase font-black text-slate-500 group-hover:text-slate-900">
                        Day
                      </span>
                      <span className="text-xl font-black text-teal-400 group-hover:text-slate-950">
                        {step.day.match(/\d+/)?.[0] || i + 1}
                      </span>
                    </div>

                    {/* Step Content */}
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-slate-100 group-hover:text-teal-400 transition-colors">
                        {step.topic}
                      </h4>
                      <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                        <span className="text-teal-500/80 font-semibold italic">
                          Focus Area:{" "}
                        </span>
                        {step.resource}
                      </p>
                    </div>

                    {/* Completion Checkmark Placeholder */}
                    <div className="hidden md:flex items-center pr-2">
                      <div className="w-6 h-6 rounded-full border-2 border-slate-800 group-hover:border-teal-500/50"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-24 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="px-10 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-bold transition-all active:scale-95 shadow-lg border border-slate-700"
            >
              Retake Assessment
            </button>
            <button
              onClick={() => window.print()}
              className="px-10 py-4 bg-linear-to-r from-teal-500 to-blue-600 text-slate-950 rounded-2xl font-black transition-all active:scale-95 shadow-xl shadow-teal-500/20"
            >
              Download PDF Report
            </button>
          </div>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `,
        }}
      />
    </div>
  );
}
