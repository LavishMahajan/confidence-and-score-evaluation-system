// import { Link } from "react-router-dom";
// import aiImage from "../assets/ai-image.png"
// export default function Home() {
//   return (
//     <div className="min-h-screen bg-slate-950 text-white selection:bg-teal-500/30">
      
//       {/* --- HERO SECTION --- */}
//       <section className="relative pt-20 pb-32 overflow-hidden">
//         {/* Animated Background Glows */}
//         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0">
//           <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse"></div>
//           <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-blue-600/20 rounded-full blur-[100px] animate-bounce-slow"></div>
//         </div>

//         <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12">
//           {/* Left Content */}
//           <div className="flex-1 text-center lg:text-left animate-fade-in-up">
//             <span className="inline-block py-1 px-3 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium mb-4">
//               Powered by Advanced Machine Learning
//             </span>
//             <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
//               Master Your Future with <br />
//               <span className="bg-linear-to-r from-teal-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
//                 AI Precision.
//               </span>
//             </h1>
//             <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
//               Predict your confidence score and receive personalized academic stream recommendations 
//               tailored to your unique strengths. Stop guessing, start achieving.
//             </p>

//             <div className="flex flex-wrap justify-center lg:justify-start gap-4">
//               <Link to="/assessment">
//                 <button className="bg-teal-500 hover:bg-teal-400 text-slate-950 px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-teal-500/20 transition-all hover:scale-105 active:scale-95">
//                   Take Assessment
//                 </button>
//               </Link>
//               <Link to="/login">
//                 <button className="bg-slate-800 hover:bg-slate-700 border border-slate-700 px-8 py-4 rounded-xl font-bold text-lg transition-all">
//                   View Demo
//                 </button>
//               </Link>
//             </div>
//           </div>

//           {/* Right Image/Graphic */}
//           <div className="flex-1 relative animate-float">
//             <div className="relative z-10 rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
//                 <img 
//                     src={aiImage}
//                     alt="AI Interface" 
//                     className="w-full h-auto object-cover opacity-80"
//                 />
//             </div>
//             {/* Floating Card Decorative Element */}
//             <div className="absolute -bottom-6 -left-6 bg-slate-900 border border-slate-700 p-4 rounded-xl shadow-2xl hidden md:block">
//                 <div className="flex items-center gap-3">
//                     <div className="w-10 h-10 bg-teal-500/20 rounded-full flex items-center justify-center text-teal-400">
//                         🚀
//                     </div>
//                     <div>
//                         <p className="text-xs text-slate-400">Accuracy Rate</p>
//                         <p className="text-sm font-bold">98.4% Precision</p>
//                     </div>
//                 </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* --- FEATURES GRID --- */}
//       <section className="py-24 bg-slate-900/50">
//         <div className="container mx-auto px-6">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl font-bold mb-4">Why use our AI System?</h2>
//             <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full"></div>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8">
//             {[
//               { title: "Smart Predictions", desc: "Analyzes your answers to predict your confidence levels accurately.", icon: "🧠" },
//               { title: "Stream Alignment", desc: "Suggests Science, Commerce, or Arts based on cognitive patterns.", icon: "📈" },
//               { title: "Instant Feedback", desc: "Get your results immediately after completing the assessment.", icon: "⚡" }
//             ].map((f, i) => (
//               <div key={i} className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-teal-500/50 transition-colors group">
//                 <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">{f.icon}</div>
//                 <h3 className="text-xl font-bold mb-3">{f.title}</h3>
//                 <p className="text-slate-400">{f.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* --- FOOTER --- */}
//       <footer className="bg-slate-950 border-t border-slate-900 py-12">
//         <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
//           <div>
//             <h2 className="text-2xl font-bold bg-linear-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
//               Student Confidence Predictor
//             </h2>
//             <p className="text-slate-500 mt-2 text-sm">© 2024 AI LMS. All rights reserved.</p>
//           </div>
          
//           <div className="flex gap-8 text-slate-400 text-sm">
//             <Link to="/" className="hover:text-teal-400 transition-colors">About</Link>
//             <Link to="/" className="hover:text-teal-400 transition-colors">Privacy</Link>
//             <Link to="/" className="hover:text-teal-400 transition-colors">Terms</Link>
//             <Link to="/" className="hover:text-teal-400 transition-colors">Contact</Link>
//           </div>

//           <div className="flex gap-4">
//             {/* Social Icons Placeholder */}
//             <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-500/20 cursor-pointer transition-colors">𝕏</div>
//             <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-500/20 cursor-pointer transition-colors">in</div>
//           </div>
//         </div>
//       </footer>

//       {/* Tailwind Custom Animation Injection */}
//       <style dangerouslySetInnerHTML={{ __html: `
//         @keyframes float {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-20px); }
//         }
//         .animate-float {
//           animation: float 6s ease-in-out infinite;
//         }
//         @keyframes fadeInUp {
//           from { opacity: 0; transform: translateY(30px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .animate-fade-in-up {
//           animation: fadeInUp 0.8s ease-out forwards;
//         }
//         .animate-bounce-slow {
//           animation: bounce 10s infinite;
//         }
//       `}} />
//     </div>
//   );
// }







import { Link } from "react-router-dom";
import aiImage from "../assets/ai-image.png"

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-teal-500/30">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-blue-600/20 rounded-full blur-[100px] animate-bounce-slow"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left animate-fade-in-up">
            <span className="inline-block py-1 px-3 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium mb-4">
              ✨ New: Voice-Enabled AI Analysis 2.0
            </span>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
              Master Your Future with <br />
              <span className="bg-linear-to-r from-teal-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                AI Precision.
              </span>
            </h1>
            <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Unlock your academic potential with our multi-dimensional evaluation. We analyze cognitive patterns, subject mastery, and verbal confidence to map your perfect career path.
            </p>

            <div className="flex justify-center lg:justify-start gap-4">
              <Link to="/assessment">
                <button className="bg-teal-500 hover:bg-teal-400 text-slate-950 px-8 py-2 rounded-xl font-bold text-lg shadow-xl shadow-teal-500/20 transition-all hover:scale-105 active:scale-95">
                  Start Free Assessment
                </button>
              </Link>
              <Link to="/login">
                <button className="bg-slate-800 hover:bg-slate-700 border border-slate-700 px-8 py-2 rounded-xl font-bold text-lg transition-all">
                  Sign In to Dashboard
                </button>
              </Link>
            </div>
          </div>

          <div className="flex-1 relative animate-float">
            <div className="relative z-10 rounded-2xl border border-white/10 overflow-hidden shadow-2xl bg-slate-900/50 backdrop-blur-sm p-2">
                <img 
                    src={aiImage}
                    alt="AI Interface" 
                    className="w-full h-auto rounded-xl object-cover opacity-90"
                />
            </div>
            <div className="absolute -bottom-16 -left-6 bg-slate-900 border border-slate-700 p-4 rounded-xl shadow-2xl hidden md:block animate-pulse">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-teal-500/20 rounded-full flex items-center justify-center text-teal-400 text-xl">🚀</div>
                    <div>
                        <p className="text-[10px] text-slate-400 uppercase font-bold">LMM Analysis</p>
                        <p className="text-sm font-bold">98.4% Precision Rate</p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- STATS STRIP --- */}
      <section className="py-12 border-y border-slate-900 bg-slate-950">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold text-white">100+</p>
              <p className="text-slate-500 text-sm">Assessments Taken</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-teal-400">15+</p>
              <p className="text-slate-500 text-sm">Academic Domains</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">24/7</p>
              <p className="text-slate-500 text-sm">AI Mentorship</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-purple-500">99%</p>
              <p className="text-slate-500 text-sm">Student Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS --- */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">Your Roadmap to Success</h2>
            <p className="text-slate-400">Three simple steps to clarify your academic future.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/4 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-slate-800 to-transparent z-0"></div>

            {[
              { step: "01", title: "Cognitive Test", desc: "Complete a domain-specific assessment designed by experts.", icon: "📝" },
              { step: "02", title: "Voice Analysis", desc: "Our AI evaluates your verbal confidence and clarity.", icon: "🎙️" },
              { step: "03", title: "Get Your Roadmap", desc: "Receive a personalized 7-day growth plan and stream recommendation.", icon: "🗺️" }
            ].map((s, i) => (
              <div key={i} className="relative z-10 text-center group">
                <div className="w-16 h-16 bg-slate-900 border-2 border-slate-800 rounded-2xl flex items-center justify-center text-2xl mb-6 mx-auto group-hover:border-teal-500 transition-colors shadow-xl">
                  {s.icon}
                </div>
                <div className="text-teal-500 font-bold mb-2 text-sm tracking-widest">{s.step}</div>
                <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FEATURES GRID --- */}
      <section className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl font-bold mb-4">Why use our AI System?</h2>
              <p className="text-slate-400">We go beyond simple scores to understand the person behind the paper.</p>
            </div>
            <Link to="/assessment" className="text-teal-400 font-bold hover:text-teal-300 transition-colors flex items-center gap-2">
              Explore all features <span>→</span>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Smart Predictions", desc: "Uses deep learning to analyze response patterns and predict confidence levels with extreme accuracy.", icon: "🧠" },
              { title: "Stream Alignment", desc: "Science, Commerce, or Arts? Our AI aligns your natural aptitude with industry demands.", icon: "📈" },
              { title: "Instant Feedback", desc: "No waiting. Get a comprehensive AI analysis and voice report the moment you finish.", icon: "⚡" },
              { title: "7-Day Roadmaps", desc: "Every report includes a customized daily study plan to bridge your knowledge gaps.", icon: "📅" },
              { title: "Performance Tracking", desc: "Visualize your growth over time with interactive history and analytics charts.", icon: "📊" },
              { title: "Voice Insights", desc: "Advanced NLP determines your subject fluency through audio response analysis.", icon: "🔊" }
            ].map((f, i) => (
              <div key={i} className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-teal-500/30 transition-all hover:-translate-y-2 group">
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform inline-block">{f.icon}</div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="bg-linear-to-br from-teal-600 to-blue-700 rounded-3xl p-12 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <h2 className="text-4xl font-bold mb-6 relative z-10">Ready to find your path?</h2>
            <p className="text-teal-50 mb-10 text-lg max-w-xl mx-auto opacity-90 relative z-10">
              Join thousands of students who have already discovered their ideal academic stream using our AI.
            </p>
            <Link to="/assessment" className="relative z-10">
              <button className="bg-white text-teal-700 px-10 py-4 rounded-xl font-black text-lg hover:bg-slate-100 transition-all hover:scale-105">
                Get Started Now
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div>
              <h2 className="text-2xl font-bold bg-linear-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
                Student Confidence Predictor
              </h2>
              <p className="text-slate-500 mt-2 text-sm max-w-xs">Building the future of personalized education through ethical AI and data science.</p>
            </div>
            
            <div className="flex gap-12 text-slate-400 text-sm">
              <div className="flex flex-col gap-3">
                <p className="text-white font-bold mb-2">Product</p>
                <Link to="/assessment" className="hover:text-teal-400 transition-colors">Assessment</Link>
                <Link to="/history" className="hover:text-teal-400 transition-colors">My Reports</Link>
              </div>
              <div className="flex flex-col gap-3">
                <p className="text-white font-bold mb-2">Company</p>
                <Link to="/" className="hover:text-teal-400 transition-colors">About AI</Link>
                <Link to="/" className="hover:text-teal-400 transition-colors">Contact</Link>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-xs">© 2026 AI LMS Predictor. Designed for Educational Excellence.</p>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-500/20 cursor-pointer transition-colors text-xs">𝕏</div>
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-500/20 cursor-pointer transition-colors text-xs">in</div>
            </div>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
        .animate-float { animation: float 6s ease-in-out infinite; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-up { animation: fadeInUp 0.8s ease-out forwards; }
        .animate-bounce-slow { animation: bounce 10s infinite; }
      `}} />
    </div>
  );
}