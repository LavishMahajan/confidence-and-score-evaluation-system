import { useState, useEffect, useRef } from "react";

export default function VoiceAssessment({ question, onSpeechSubmit, loading }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  
  // 1. Move the support check to a state-initializer or a separate ref
  // This prevents calling setState synchronously inside the effect
  const [isSupported] = useState(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    return !!SpeechRecognition;
  });

  const recognitionRef = useRef(null);

  useEffect(() => {
    if (!isSupported) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      let finalTranscript = "";
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        }
      }
      if (finalTranscript) {
        setTranscript((prev) => prev + (prev ? " " : "") + finalTranscript);
      }
    };

    recognition.onerror = (event) => {
      console.error("Speech error:", event.error);
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    // Cleanup: stop recognition if the component unmounts
    return () => {
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, [isSupported]);

  const toggleListen = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setTranscript("");
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  // 2. Early return UI if not supported (Cleanest way to handle errors)
  if (!isSupported) {
    return (
      <div className="bg-red-500/10 border border-red-500/50 p-6 rounded-2xl text-center">
        <p className="text-red-500 font-bold">
          ⚠️ Browser Not Supported
        </p>
        <p className="text-slate-400 text-sm mt-2">
          Voice evaluation requires Chrome or Edge. Please switch browsers to use this feature.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in-up">
      <div className="bg-slate-900/80 backdrop-blur-xl p-8 rounded-4xl border border-slate-800 shadow-2xl space-y-6">
        
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-teal-400 italic">Conceptual Oral Test</h3>
          <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${isListening ? 'bg-red-500/20 text-red-500 animate-pulse' : 'bg-slate-800 text-slate-500'}`}>
            {isListening ? "Recording Live" : "Microphone Ready"}
          </div>
        </div>

        <div className="p-6 bg-slate-950/50 rounded-2xl border border-slate-800">
          <p className="text-lg text-slate-200 font-medium leading-relaxed">
            {question}
          </p>
        </div>

        <div className="relative">
          <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 min-h-37.5 text-slate-300 italic text-lg leading-relaxed">
            {transcript || (isListening ? "Listening..." : "Click start and explain the concept...")}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={toggleListen}
            className={`flex-1 py-4 rounded-xl font-black transition-all ${
              isListening 
              ? "bg-red-500/20 text-red-500 border border-red-500/50" 
              : "bg-slate-800 text-white hover:bg-slate-700"
            }`}
          >
            {isListening ? "🛑 Stop & Review" : "🎤 Start Recording"}
          </button>

          <button
            onClick={() => onSpeechSubmit(transcript)}
            disabled={!transcript || isListening || loading}
            className="flex-1 py-4 bg-linear-to-r from-teal-500 to-blue-600 text-slate-950 rounded-xl font-black shadow-lg disabled:opacity-30 transition-all"
          >
            {loading ? "AI is Thinking..." : "Submit Explanation"}
          </button>
        </div>
      </div>
    </div>
  );
}