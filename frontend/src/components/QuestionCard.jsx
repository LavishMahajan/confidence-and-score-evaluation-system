import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";

export default function QuestionCard({ q, index, onAnswer }) {
  const optionLabels = ["A", "B", "C", "D"];
  const [selected, setSelected] = useState(null);

  const handleSelect = (optionIndex) => {
    setSelected(optionIndex);
    onAnswer(index, optionIndex);
  };

  // Helper to fix double backslashes in LaTeX strings coming from DB
  const formatLatex = (str) => {
    if (typeof str !== "string") return str;
    return str.replace(/\\\\/g, "\\");
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-slate-900/80 backdrop-blur-md border border-slate-800 p-8 rounded-3xl shadow-2xl mb-8 animate-fade-in-up">
      {/* Question Header */}
      <div className="flex items-start gap-4 mb-8">
        <span className="shrink-0 w-10 h-10 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold border border-teal-500/30">
          {index + 1}
        </span>
        <div className="text-xl md:text-2xl font-semibold text-slate-100 leading-relaxed prose-invert prose-p:inline">
          <ReactMarkdown
            remarkPlugins={[remarkMath]}
            rehypePlugins={[rehypeKatex]}
          >
            {formatLatex(q.question)}
          </ReactMarkdown>
        </div>
      </div>

      {/* Options List */}
      <div className="grid grid-cols-1 gap-4">
        {q.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            className={`group flex items-center gap-4 w-full p-4 rounded-2xl border-2 transition-all duration-200 text-left
              ${
                selected === i
                  ? "bg-teal-500/10 border-teal-500 text-teal-400 shadow-lg shadow-teal-500/10"
                  : "bg-slate-800/50 border-slate-700 text-slate-300 hover:border-slate-500 hover:bg-slate-800"
              }`}
          >
            {/* Option Label */}
            <span
              className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-colors
              ${
                selected === i
                  ? "bg-teal-50 text-slate-950"
                  : "bg-slate-700 text-slate-400 group-hover:bg-slate-600 group-hover:text-slate-200"
              }`}
            >
              {optionLabels[i]}
            </span>

            {/* Option Text with LaTeX Support */}
            <div className="text-lg font-medium prose-invert prose-p:m-0">
              <ReactMarkdown
                remarkPlugins={[remarkMath]}
                rehypePlugins={[rehypeKatex]}
              >
                {formatLatex(opt)}
              </ReactMarkdown>
            </div>
          </button>
        ))}
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.4s ease-out forwards;
        }
        /* Fix for inline math alignment */
        .katex-display { margin: 0.5em 0; }
        .prose p { margin: 0; }
      `,
        }}
      />
    </div>
  );
}
