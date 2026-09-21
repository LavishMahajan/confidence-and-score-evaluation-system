// // import { useState, useEffect } from "react";
// // import { useNavigate } from "react-router-dom";

// // const Predict = () => {
// //   const navigate = useNavigate();

// //   const [scores, setScores] = useState({
// //     math: "",
// //     physics: "",
// //     chemistry: "",
// //     biology: "",
// //     english: "",
// //     history: "",
// //   });

// //   const [result, setResult] = useState(null);
// //   const [roadmap, setRoadmap] = useState(null);

// //   const [loading, setLoading] = useState(false);
// //   const [roadmapLoading, setRoadmapLoading] = useState(false);
// //   const [error, setError] = useState("");

// //   // 🔐 Protect route
// //   useEffect(() => {
// //     const token = localStorage.getItem("access_token");
// //     if (!token) {
// //       navigate("/login");
// //     }
// //   }, [navigate]);

// //   const handleChange = (e) => {
// //     setScores({ ...scores, [e.target.name]: e.target.value });
// //   };

// //   const handlePredict = async (e) => {
// //     e.preventDefault();
// //     setError("");
// //     setResult(null);
// //     setRoadmap(null);
// //     setLoading(true);

// //     const token = localStorage.getItem("access_token");

// //     try {
// //       const res = await fetch("http://127.0.0.1:8000/predict", {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //           Authorization: `Bearer ${token}`,
// //         },
// //         body: JSON.stringify({
// //           scores: {
// //             math: Number(scores.math),
// //             physics: Number(scores.physics),
// //             chemistry: Number(scores.chemistry),
// //             biology: Number(scores.biology),
// //             english: Number(scores.english),
// //             history: Number(scores.history),
// //           },
// //         }),
// //       });

// //       const data = await res.json();

// //       if (!res.ok) {
// //         throw new Error(data.detail || "Prediction failed");
// //       }

// //       setResult(data);
// //     } catch (err) {
// //       setError(err.message);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const generateRoadmap = async (assessmentId) => {
// //     if (!assessmentId) {
// //       setError("Invalid assessment ID. Please predict again.");
// //       return;
// //     }

// //     setRoadmapLoading(true);
// //     setError("");

// //     const token = localStorage.getItem("access_token");

// //     try {
// //       const res = await fetch(`http://127.0.0.1:8000/roadmap/${assessmentId}`, {
// //         headers: {
// //           Authorization: `Bearer ${token}`,
// //         },
// //       });

// //       const data = await res.json();

// //       if (!res.ok) {
// //         throw new Error(data.detail || "Failed to generate roadmap");
// //       }

// //       setRoadmap(data);
// //     } catch (err) {
// //       setError(err.message);
// //     } finally {
// //       setRoadmapLoading(false);
// //     }
// //   };

// //   const logout = () => {
// //     localStorage.clear();
// //     navigate("/login");
// //   };

// //   return (
// //     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
// //       <div className="bg-white p-8 rounded-xl shadow-lg max-w-xl w-full">
// //         <div className="flex justify-between items-center mb-6">
// //           <h2 className="text-2xl font-bold">Student Prediction</h2>
// //           <button
// //             onClick={logout}
// //             className="text-sm text-red-500 hover:underline"
// //           >
// //             Logout
// //           </button>
// //         </div>

// //         <form onSubmit={handlePredict} className="grid grid-cols-2 gap-4">
// //           {Object.keys(scores).map((subject) => (
// //             <input
// //               key={subject}
// //               type="number"
// //               min="0"
// //               max="100"
// //               name={subject}
// //               placeholder={subject.toUpperCase()}
// //               value={scores[subject]}
// //               onChange={handleChange}
// //               className="p-3 border rounded"
// //               required
// //             />
// //           ))}

// //           <button
// //             type="submit"
// //             disabled={loading}
// //             className="col-span-2 bg-green-600 text-white p-3 rounded hover:bg-green-700 transition"
// //           >
// //             {loading ? "Predicting..." : "Predict Stream"}
// //           </button>
// //         </form>

// //         {error && <p className="text-red-500 text-center mt-4">{error}</p>}

// //         {result && (
// //           <div className="mt-6 p-4 bg-gray-50 rounded text-center">
// //             <p className="text-lg font-semibold">
// //               Confidence Score:
// //               <span className="text-blue-600"> {result.confidence_score}%</span>
// //             </p>

// //             <p className="text-lg font-semibold mt-2">
// //               Recommended Stream:
// //               <span className="text-green-600">
// //                 {" "}
// //                 {result.recommended_stream}
// //               </span>
// //             </p>

// //             <button
// //               onClick={() => generateRoadmap(result.assessment_id)}
// //               disabled={roadmapLoading}
// //               className="mt-4 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 disabled:opacity-50"
// //             >
// //               {roadmapLoading
// //                 ? "Generating Roadmap..."
// //                 : "Generate Career Roadmap"}
// //             </button>
// //           </div>
// //         )}

// //         {roadmap && (
// //           <div className="mt-6 bg-white p-4 rounded shadow text-left">
// //             <h3 className="text-xl font-bold mb-2">Your Career Roadmap</h3>
// //             <pre className="whitespace-pre-wrap text-sm text-gray-700">
// //               {roadmap.roadmap}
// //             </pre>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Predict;

// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// const Predict = () => {
//   const navigate = useNavigate();

//   const [scores, setScores] = useState({
//     math: "",
//     physics: "",
//     chemistry: "",
//     biology: "",
//     english: "",
//     history: "",
//   });

//   const [result, setResult] = useState(null);
//   const [roadmap, setRoadmap] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [roadmapLoading, setRoadmapLoading] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const token = localStorage.getItem("access_token");
//     if (!token) {
//       navigate("/login");
//     }
//   }, [navigate]);

//   const handleChange = (e) => {
//     setScores({ ...scores, [e.target.name]: e.target.value });
//   };

//   const handlePredict = async (e) => {
//     e.preventDefault();
//     setError("");
//     setResult(null);
//     setRoadmap(null);
//     setLoading(true);

//     const token = localStorage.getItem("access_token");

//     try {
//       const res = await fetch("http://127.0.0.1:8000/predict", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           scores: Object.fromEntries(
//             Object.entries(scores).map(([k, v]) => [k, Number(v)])
//           ),
//         }),
//       });

//       const data = await res.json();
//       if (!res.ok) throw new Error(data.detail || "Prediction failed");
//       setResult(data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const generateRoadmap = async (assessmentId) => {
//     if (!assessmentId) {
//       setError("Invalid assessment ID. Please predict again.");
//       return;
//     }
//     setRoadmapLoading(true);
//     setError("");
//     const token = localStorage.getItem("access_token");

//     try {
//       const res = await fetch(`http://127.0.0.1:8000/roadmap/${assessmentId}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.detail || "Failed to generate roadmap");
//       setRoadmap(data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setRoadmapLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-950 text-white p-6 relative overflow-hidden">
//       {/* Background Orbs */}
//       <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] -z-10"></div>
//       <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px] -z-10"></div>

//       <div className="max-w-4xl mx-auto pt-10">
//         <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">

//           {/* Header */}
//           <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
//             <div>
//               <h2 className="text-3xl font-extrabold bg-linear-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
//                 Performance Analytics
//               </h2>
//               <p className="text-slate-400 text-sm mt-1">Enter your scores to generate AI insights</p>
//             </div>
//           </div>

//           <div className="p-8">
//             <form onSubmit={handlePredict} className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {Object.keys(scores).map((subject) => (
//                 <div key={subject} className="space-y-2">
//                   <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
//                     {subject}
//                   </label>
//                   <input
//                     type="number"
//                     min="0"
//                     max="100"
//                     name={subject}
//                     placeholder="Score (0-100)"
//                     value={scores[subject]}
//                     onChange={handleChange}
//                     className="w-full bg-slate-800/50 border border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-teal-500 outline-none transition-all text-white"
//                     required
//                   />
//                 </div>
//               ))}

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="md:col-span-2 bg-linear-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 text-slate-950 font-bold py-4 rounded-xl shadow-lg shadow-teal-500/20 transition-all active:scale-95 disabled:opacity-50"
//               >
//                 {loading ? (
//                   <span className="flex items-center justify-center gap-2">
//                     <svg className="animate-spin h-5 w-5 text-slate-950" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
//                     Processing AI Analysis...
//                   </span>
//                 ) : "Run Prediction"}
//               </button>
//             </form>

//             {error && (
//               <div className="mt-6 p-4 bg-red-500/10 border border-red-500/50 text-red-500 rounded-xl text-center animate-shake">
//                 {error}
//               </div>
//             )}

//             {/* Results Section */}
//             {result && (
//               <div className="mt-10 animate-fade-in-up">
//                 <div className="grid md:grid-cols-2 gap-6">
//                   {/* Confidence Card */}
//                   <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-2xl">
//                     <p className="text-slate-400 text-sm mb-2 font-medium">Confidence Score</p>
//                     <div className="flex items-end gap-2">
//                       <span className="text-5xl font-black text-teal-400">{result.confidence_score}%</span>
//                     </div>
//                     {/* Visual Meter */}
//                     <div className="w-full bg-slate-700 h-2 rounded-full mt-4 overflow-hidden">
//                       <div
//                         className="h-full bg-linear-to-r from-teal-500 to-blue-500 transition-all duration-1000"
//                         style={{ width: `${result.confidence_score}%` }}
//                       ></div>
//                     </div>
//                   </div>

//                   {/* Recommendation Card */}
//                   <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-2xl">
//                     <p className="text-slate-400 text-sm mb-2 font-medium">Recommended Stream</p>
//                     <p className="text-3xl font-bold text-white uppercase tracking-tight">
//                       {result.recommended_stream}
//                     </p>
//                     <button
//                       onClick={() => generateRoadmap(result.assessment_id)}
//                       disabled={roadmapLoading}
//                       className="mt-4 text-sm text-teal-400 hover:text-teal-300 font-bold underline underline-offset-4 transition-colors disabled:opacity-50"
//                     >
//                       {roadmapLoading ? "Processing Roadmap..." : "→ Get AI Career Roadmap"}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Roadmap Section */}
//             {roadmap && (
//               <div className="mt-8 animate-fade-in-up">
//                 <div className="bg-slate-900 border border-teal-500/30 p-8 rounded-2xl">
//                   <div className="flex items-center gap-3 mb-4">
//                     <span className="text-2xl">🗺️</span>
//                     <h3 className="text-xl font-bold text-white">Your Career Roadmap</h3>
//                   </div>
//                   <div className="prose prose-invert max-w-none">
//                     <p className="whitespace-pre-wrap text-slate-300 leading-relaxed italic border-l-4 border-teal-500 pl-4 bg-teal-500/5 py-4">
//                       {roadmap.roadmap}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       <style dangerouslySetInnerHTML={{ __html: `
//         @keyframes fadeInUp {
//           from { opacity: 0; transform: translateY(20px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .animate-fade-in-up {
//           animation: fadeInUp 0.5s ease-out forwards;
//         }
//       `}} />
//     </div>
//   );
// };

// export default Predict;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Predict = () => {
  const navigate = useNavigate();

  const [userInterest, setUserInterest] = useState("");
  const [result, setResult] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [roadmapLoading, setRoadmapLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) navigate("/login");
  }, [navigate]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setResult(null); // Clear previous results
    setRoadmap(null);
    setError("");
    
    const formData = new FormData();
    formData.append("file", file);
    const token = localStorage.getItem("access_token");

    try {
      const res = await fetch("http://127.0.0.1:8000/predict-from-marksheet", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to process marksheet");

      setResult({
        confidence_score: data.confidence_score,
        recommended_stream: data.recommended_stream,
        assessment_id: data.assessment_id,
        domain_scores: data.domain_scores,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const generateRoadmap = async (assessmentId) => {
    if (!userInterest.trim()) {
      setError("Please tell us your dream career interest first!");
      return;
    }
    setRoadmapLoading(true);
    setError("");
    const token = localStorage.getItem("access_token");
    try {
      const res = await fetch(`http://127.0.0.1:8000/roadmap/${assessmentId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ interest: userInterest }),
      });
      const data = await res.json();
      setRoadmap(data);
    } catch {
      setError("Failed to generate roadmap.");
    } finally {
      setRoadmapLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] -z-10"></div>

      <div className="max-w-4xl mx-auto pt-10">
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-2xl">
          <div className="p-8 border-b border-slate-800 bg-slate-900/50">
            <h2 className="text-3xl font-extrabold bg-linear-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
              Smart Stream Predictor
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Upload your 10th marksheet for AI-powered domain analysis
            </p>
          </div>

          <div className="p-8 space-y-8">
            {/* Marksheet Upload Zone */}
            <div className="relative group">
              <label className={`flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${uploading ? 'border-teal-500 bg-slate-800/50' : 'border-slate-700 bg-slate-800/30 hover:bg-slate-800/50 hover:border-teal-500/50'}`}>
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <div className={`w-16 h-16 mb-4 rounded-full flex items-center justify-center bg-slate-900 border border-slate-700 group-hover:border-teal-500/50 transition-all ${uploading ? 'animate-pulse' : ''}`}>
                    <span className="text-3xl">
                      {uploading ? "⌛" : "📄"}
                    </span>
                  </div>
                  <p className="text-base font-medium text-slate-300">
                    {uploading ? "AI is reading your marksheet..." : "Click to upload 10th Marksheet"}
                  </p>
                  <p className="text-xs text-slate-500 mt-2">
                    Supports JPG, PNG, and PDF
                  </p>
                </div>
                <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*,.pdf" disabled={uploading} />
              </label>
            </div>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/50 text-red-500 rounded-xl text-center animate-shake">
                {error}
              </div>
            )}

            {/* Results & Interest Entry */}
            {result && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-2xl">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Confidence Score</p>
                    <span className="text-5xl font-black text-teal-400">{result.confidence_score}%</span>
                    <div className="w-full bg-slate-700 h-1.5 rounded-full mt-4">
                      <div className="h-full bg-teal-500 transition-all duration-1000" style={{ width: `${result.confidence_score}%` }}></div>
                    </div>
                  </div>

                  <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-2xl flex flex-col justify-center">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Recommended Stream</p>
                    <p className="text-3xl font-bold text-white">{result.recommended_stream}</p>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-inner border-t-teal-500/30">
                  <label className="block text-sm font-medium text-slate-400 mb-3">
                    Where do you see yourself in the future? (e.g., Space Scientist, Fashion Designer)
                  </label>
                  <div className="flex flex-col md:flex-row gap-4">
                    <input
                      type="text"
                      placeholder="Enter your career interest..."
                      value={userInterest}
                      onChange={(e) => setUserInterest(e.target.value)}
                      className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                    />
                    <button
                      onClick={() => generateRoadmap(result.assessment_id)}
                      disabled={roadmapLoading}
                      className="bg-teal-500 hover:bg-teal-400 text-slate-950 px-8 py-3 rounded-xl font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {roadmapLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                          Planning...
                        </>
                      ) : "Generate Roadmap"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {roadmap && (
              <div className="mt-8 bg-slate-900 border border-teal-500/20 p-8 rounded-2xl animate-in zoom-in-95 duration-500 relative">
                <div className="absolute top-4 right-4 text-[10px] font-black text-teal-500/30 uppercase tracking-[0.2em]">
                  AI Strategist Alpha
                </div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <span className="p-2 bg-teal-500/10 rounded-lg">🚀</span>
                  Your Personalized Path to {userInterest}
                </h3>
                <div className="prose prose-invert max-w-none whitespace-pre-wrap text-slate-300 text-md leading-relaxed border-l-4 border-teal-500/50 pl-6">
                  {roadmap.roadmap}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Predict;
