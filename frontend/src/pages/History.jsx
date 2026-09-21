// import { useEffect, useState } from "react";

// const History = () => {
//   const [history, setHistory] = useState([]);
//   const [explanation, setExplanation] = useState("");
//   const token = localStorage.getItem("access_token");

//   useEffect(() => {
//     fetch("http://127.0.0.1:8000/history", {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     })
//       .then((res) => {
//         if (!res.ok) throw new Error("Unauthorized");
//         return res.json();
//       })
//       .then((data) => setHistory(data))
//       .catch((err) => console.error(err));
//   }, [token]);

//   const fetchExplanation = async (id) => {
//     const res = await fetch(`http://127.0.0.1:8000/explain/${id}`, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });
//     const data = await res.json();
//     setExplanation(data.explanation);
//   };

//   return (
//     <div className="min-h-screen p-8 bg-gray-100">
//       <h1 className="text-3xl font-bold mb-6">Prediction History</h1>

//       {history.length === 0 && (
//         <p className="text-gray-500">No predictions yet.</p>
//       )}

//       <div className="grid gap-4">
//         {history.map((item) => (
//           <div key={item.id} className="bg-white p-6 rounded-xl shadow">
//             <p className="text-sm text-gray-500">
//               {new Date(item.timestamp).toLocaleString()}
//             </p>

//             <p className="mt-2">
//               <strong>Confidence:</strong> {item.predicted_confidence}
//             </p>

//             <p>
//               <strong>Stream:</strong> {item.predicted_stream}
//             </p>

//             <button
//               onClick={() => fetchExplanation(item.id)}
//               className="mt-3 text-blue-600 underline"
//             >
//               Explain Prediction
//             </button>
//           </div>
//         ))}
//       </div>

//       {explanation && (
//         <div className="mt-8 bg-white p-6 rounded-xl shadow">
//           <h2 className="text-xl font-semibold mb-2">AI Explanation</h2>
//           <p className="whitespace-pre-line">{explanation}</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default History;

import { useEffect, useState } from "react";

const History = () => {
  const [history, setHistory] = useState([]);
  const [explanation, setExplanation] = useState("");
  const [loadingId, setLoadingId] = useState(null); 
  const [fetchingHistory, setFetchingHistory] = useState(true); // Added loading state for history
  const token = localStorage.getItem("access_token");

  useEffect(() => {
    setFetchingHistory(true);
    fetch("http://127.0.0.1:8000/history", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized or server error");
        return res.json();
      })
      .then((data) => {
        setHistory(data);
        setFetchingHistory(false);
      })
      .catch((err) => {
        console.error("Fetch Error:", err);
        setFetchingHistory(false);
      });
  }, [token]);

  const fetchExplanation = async (id) => {
    setLoadingId(id);
    try {
      const res = await fetch(`http://127.0.0.1:8000/explain/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      setExplanation(data.explanation);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-12 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-purple-600/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <header className="mb-12">
          <h1 className="text-4xl font-extrabold bg-linear-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
            Insight History
          </h1>
          <p className="text-slate-400 mt-2">
            Review your past domain-based predictions and AI analyses.
          </p>
        </header>

        {fetchingHistory ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : history.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/40 border border-dashed border-slate-700 rounded-3xl">
            <p className="text-slate-500 text-lg">No predictions found in your history.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {history.map((item, index) => (
              <div
                key={item._id} // ✅ Changed from item.id to item._id
                className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800 hover:border-teal-500/50 transition-all group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500 bg-slate-800 px-2 py-1 rounded">
                    ID: #{item.id ? item.id.slice(-6) : 'N/A'} 
                  </span>
                  <p className="text-xs text-slate-400">
                    {item.timestamp ? new Date(item.timestamp).toLocaleDateString() : 'Recent'}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">
                      Recommended Stream
                    </p>
                    <p className="text-xl font-bold text-teal-400 uppercase tracking-tight">
                      {item.predicted_stream || item.recommended_stream} 
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">
                      Confidence Level
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-white">
                        {item.confidence_score || item.predicted_confidence}% 
                      </span>
                      <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500"
                          style={{ width: `${item.confidence_score || item.predicted_confidence}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => fetchExplanation(item._id || item.id)} // ✅ Changed to item._id
                  disabled={loadingId === item._id}
                  className="mt-6 w-full py-2.5 bg-slate-800 hover:bg-teal-600/20 hover:text-teal-400 text-slate-200 text-xs font-bold rounded-xl transition-all active:scale-95 disabled:opacity-50 border border-slate-700 hover:border-teal-500/50"
                >
                  {loadingId === item._id ? "Analyzing..." : "Explain Prediction"}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Modal-style Explanation Container */}
        {explanation && (
          <div className="mt-12 animate-fade-in-up">
            <div className="bg-slate-900 border border-teal-500/30 p-8 rounded-3xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-teal-500/10 blur-2xl"></div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400">✨</div>
                <h2 className="text-2xl font-bold">AI Detailed Explanation</h2>
              </div>
              <div className="prose prose-invert max-w-none">
                <p className="text-slate-300 leading-relaxed whitespace-pre-line bg-slate-950/50 p-6 rounded-2xl border border-slate-800">
                  {explanation}
                </p>
              </div>
              <button
                onClick={() => setExplanation("")}
                className="mt-6 text-slate-500 hover:text-white text-xs font-medium transition-colors"
              >
                Close Explanation
              </button>
            </div>
          </div>
        )}
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in-up {
            animation: fadeInUp 0.5s ease-out forwards;
          }
        `,
        }}
      />
    </div>
  );
};

export default History;
