// import { useState } from "react";
// export default function AssessmentForm({ onStart }) {
//   const [form, setForm] = useState({
//     assessment_type: "mcq",
//     subject: "Math",
//     difficulty: "Medium",
//     num_questions: 5,
//   });

//   return (
//     <div className="card bg-slate-800 flex justify-center gap-4 rounded-xl shadow-xl shadow-slate-300">
//       <h2 className="text-xl font-bold text-center text-teal-600">Start Assessment</h2>

//       <select className="rounded-xl px-12 py-3 text-xl" onChange={e => setForm({ ...form, assessment_type: e.target.value })}>
//         <option value="mcq">MCQ</option>
//         <option value="true-false">True / False</option>
//       </select>

//       <input
//         className="rounded-xl px-12 py-3 text-xl "
//         placeholder="Subject"
//         value={form.subject}
//         onChange={e => setForm({ ...form, subject: e.target.value })}
//       />

//       <select className="rounded-xl px-12 py-3 text-xl" onChange={e => setForm({ ...form, difficulty: e.target.value })}>
//         <option>Easy</option>
//         <option>Medium</option>
//         <option>Hard</option>
//       </select>

//       <input
//         className="rounded-xl px-12 py-3 text-xl"
//         type="number"
//         value={form.num_questions}
//         onChange={e => setForm({ ...form, num_questions: +e.target.value })}
//       />

//       <button className="bg-teal-800 px-6 py-2 rounded-xl text-xl text-center font-bold" onClick={() => onStart(form)}>Start</button>
//     </div>
//   );
// }

import { useState } from "react";

export default function AssessmentForm({ onStart }) {
  const [form, setForm] = useState({
    assessment_type: "mcq",
    subject: "Math",
    difficulty: "Medium",
    num_questions: 5,
  });

  const handleSubmit = (e) => {
    e.preventDefault(); // 1. STOPS the page from refreshing
    console.log("Form submitted, calling onStart..."); // 2. DEBUG LOG
    if (onStart) {
      onStart(form); // 3. TRIGGERS the API call in parent
    } else {
      console.error("onStart prop is missing!");
    }
  };

  return (
    /* This outer div ensures the dark theme covers the area if used standalone */
    <div className="w-full flex items-center justify-center p-4">
      <div className="w-full max-w-md relative group animate-fade-in-up">
        {/* Decorative Glow */}
        <div className="absolute -inset-0.5 bg-linear-to-r from-teal-500 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>

        <form
          onSubmit={handleSubmit}
          className="relative bg-slate-900/90 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-slate-800 flex flex-col gap-6"
        >
          <div className="text-center">
            <h2 className="text-2xl font-black bg-linear-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent tracking-tight">
              Assessment Settings
            </h2>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1 font-bold">
              AI Configuration Portal
            </p>
          </div>

          <div className="space-y-5">
            {/* Assessment Type */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
                Test Format
              </label>
              <select
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-teal-500 outline-none appearance-none cursor-pointer"
                onChange={(e) =>
                  setForm({ ...form, assessment_type: e.target.value })
                }
                value={form.assessment_type}
              >
                <option value="mcq">Multiple Choice (MCQ)</option>
                <option value="true-false">True / False</option>
              </select>
            </div>

            {/* Subject */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
                Target Subject
              </label>
              <input
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                placeholder="e.g. Modern History..."
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Difficulty */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
                  Difficulty
                </label>
                <select
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-teal-500 outline-none appearance-none cursor-pointer"
                  onChange={(e) =>
                    setForm({ ...form, difficulty: e.target.value })
                  }
                  value={form.difficulty}
                >
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                </select>
              </div>

              {/* Number of Questions */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
                  Questions
                </label>
                <input
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                  type="number"
                  min="1"
                  max="20"
                  value={form.num_questions}
                  onChange={(e) =>
                    setForm({ ...form, num_questions: +e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="group relative mt-2 w-full overflow-hidden rounded-xl bg-linear-to-r from-teal-500 to-blue-600 p-px focus:outline-none focus:ring-2 focus:ring-teal-500 active:scale-[0.98] transition-transform"
          >
            <div className="relative flex items-center justify-center rounded-[11px] bg-slate-900 py-4 transition-all group-hover:bg-transparent">
              <span className="font-black text-white group-hover:text-slate-950 transition-colors duration-200">
                INITIALIZE ASSESSMENT
              </span>
            </div>
          </button>
        </form>
      </div>
    </div>
  );
}
