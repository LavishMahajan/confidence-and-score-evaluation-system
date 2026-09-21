// import { useState } from "react";
// import AssessmentForm from "../components/AssessmentForm";
// import QuestionCard from "../components/QuestionCard";
// import AssessmentResult from "../components/AssessmentResult";
// import { startAssessment, submitAssessment } from "../api/assessmentApi";

// export default function AssessmentPage() {
//   const token = localStorage.getItem("access_token");

//   const [questions, setQuestions] = useState([]);
//   const [state, setState] = useState(null);
//   const [answers, setAnswers] = useState([]);
//   const [result, setResult] = useState(null);

//   const handleStart = async (form) => {
//     const res = await startAssessment(form, token);
//     setQuestions(res.questions);
//     setState(res.state);
//     setAnswers(Array(res.questions.length).fill(null));
//   };

//   const handleAnswer = (i, ans) => {
//     const copy = [...answers];
//     copy[i] = ans;
//     setAnswers(copy);
//   };

//   const handleSubmit = async () => {
//     const res = await submitAssessment({ answers, state }, token);
//     setResult(res);
//   };

//   return (
//     <div className="min-h-screen bg-slate-950 text-white p-6 relative overflow-hidden">

//       {/* 1. Show Form if no questions loaded yet */}
//       {!questions.length && !result && (
//         <div className="w-full max-w-md">
//             <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Start Your Assessment</h2>
//             <AssessmentForm onStart={handleStart} />
//         </div>
//       )}

//       {/* 2. Show Questions */}
//       <div className="w-full max-w-2xl space-y-6">
//         {questions.map((q, i) => (
//             <QuestionCard key={i} q={q} index={i} onAnswer={handleAnswer} />
//         ))}
//       </div>

//       {/* 3. Show Submit Button */}
//       {questions.length > 0 && !result && (
//         <button
//             onClick={handleSubmit}
//             className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 shadow-md"
//         >
//             Submit Assessment
//         </button>
//       )}

//       {/* 4. Show Result */}
//       {result && <AssessmentResult result={result} />}
//     </div>
//   );
// }

import { useState, useEffect, useCallback } from "react";
import AssessmentForm from "../components/AssessmentForm";
import QuestionCard from "../components/QuestionCard";
import AssessmentResult from "../components/AssessmentResult";
import VoiceAssessment from "../components/VoiceAssessment"; // New Import
import { startAssessment, submitAssessment } from "../api/assessmentApi";

export default function AssessmentPage() {
  const token = localStorage.getItem("access_token");

  const [questions, setQuestions] = useState([]);
  const [state, setState] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);
  
  // New state for Voice Feature
  const [showVoiceSection, setShowVoiceSection] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState("");

  const handleSubmit = useCallback(async () => {
    setLoading(true);
    setTimeLeft(null); 
    try {
      // We send standard answers + the voice transcript for AI analysis
      const res = await submitAssessment({ 
        answers, 
        state, 
        voice_explanation: voiceTranscript 
      }, token);
      
      setResult(res);
      setQuestions([]);
      setShowVoiceSection(false);
    } catch (err) {
      console.error("Submission Error:", err);
      alert("Failed to submit assessment.");
    } finally {
      setLoading(false);
    }
  }, [answers, state, token, voiceTranscript]);

  useEffect(() => {
    if (timeLeft === null) return;
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }
    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timerId);
  }, [timeLeft, handleSubmit]);

  const handleStart = async (formData) => {
  setLoading(true);
  
  // Grab the freshest token possible
  const freshToken = localStorage.getItem("access_token");

  if (!freshToken) {
    alert("Session expired. Please log in.");
    setLoading(false);
    return;
  }

  try {
    const res = await startAssessment(formData, freshToken);
    setQuestions(res.questions);
    setState(res.state);
    setAnswers(Array(res.questions.length).fill(null));
    setTimeLeft(res.questions.length * 60);
  } catch (err) {
    console.error("API Error:", err);
    // If the error message is "Unauthorized", you might want to redirect to login
  } finally {
    setLoading(false);
  }
};

  const handleAnswer = (i, ans) => {
    const copy = [...answers];
    copy[i] = ans;
    setAnswers(copy);
  };

  const handleVoiceSubmit = (transcript) => {
    setVoiceTranscript(transcript);
    // After voice is recorded, we can now proceed to final submission
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center py-10 px-4 relative">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-125 h-125 bg-teal-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-125 h-125 bg-blue-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Timer Bar */}
        {questions.length > 0 && !result && timeLeft !== null && (
          <div className={`sticky top-24 z-30 w-full max-w-2xl flex items-center justify-between p-4 rounded-2xl border backdrop-blur-md mb-8 transition-all duration-500 ${timeLeft < 30 ? "bg-red-500/20 border-red-500 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.4)]" : "bg-slate-900/80 border-slate-700 shadow-xl"}`}>
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${timeLeft < 30 ? "bg-red-400" : "bg-teal-400"}`}></span>
                <span className={`relative inline-flex rounded-full h-3 w-3 ${timeLeft < 30 ? "bg-red-500" : "bg-teal-500"}`}></span>
              </span>
              <span className="text-slate-400 font-bold uppercase text-xs tracking-[0.2em]">Session Time</span>
            </div>
            <span className={`text-3xl font-mono font-black tabular-nums ${timeLeft < 30 ? "text-red-500" : "text-teal-400"}`}>{formatTime(timeLeft)}</span>
          </div>
        )}

        {/* 1. INITIAL FORM */}
        {!questions.length && !result && (
          <div className="w-full max-w-md animate-fade-in">
            <AssessmentForm onStart={handleStart} />
            {loading && (
              <div className="flex flex-col items-center mt-8 space-y-4">
                <div className="w-12 h-12 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin"></div>
                <p className="text-teal-400 font-bold tracking-widest text-sm animate-pulse uppercase">AI Engine Generating Questions...</p>
              </div>
            )}
          </div>
        )}

        {/* 2. QUESTIONS VIEW + VOICE SECTION */}
        {questions.length > 0 && !result && (
          <div className="w-full max-w-2xl space-y-8 animate-fade-in">
            
            {!showVoiceSection ? (
              <>
                <div className="space-y-6">
                  {questions.map((q, i) => (
                    <QuestionCard key={i} q={q} index={i} onAnswer={handleAnswer} />
                  ))}
                </div>
                <button
                  onClick={() => setShowVoiceSection(true)}
                  className="w-full bg-slate-800 text-white py-4 rounded-2xl font-bold border border-slate-700 hover:bg-slate-700 transition-all"
                >
                  Continue to Oral Explanation →
                </button>
              </>
            ) : (
              <div className="space-y-6">
                <VoiceAssessment 
                  question={`In your own words, explain the core concept of ${state?.subject || "this topic"} as it relates to the questions you just answered.`}
                  onSpeechSubmit={handleVoiceSubmit}
                  loading={loading}
                />
                
                <button
                  onClick={handleSubmit}
                  disabled={loading || !voiceTranscript}
                  className="w-full bg-linear-to-r from-teal-500 to-blue-600 text-slate-950 py-5 rounded-2xl font-black text-xl shadow-xl shadow-teal-500/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 mb-20"
                >
                  {loading ? "Analyzing Conceptual Mastery..." : "Final Submission"}
                </button>
                
                <button 
                  onClick={() => setShowVoiceSection(false)}
                  className="w-full text-slate-500 text-sm font-bold hover:text-slate-300"
                >
                  ← Go back to questions
                </button>
              </div>
            )}
          </div>
        )}

        {/* 3. RESULT VIEW */}
        {result && (
          <div className="w-full max-w-4xl animate-fade-in">
            <AssessmentResult result={result} />
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
      `}} />
    </div>
  );
}
