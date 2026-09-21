// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Register from "./pages/Register";
// import Login from "./pages/Login";
// import Predict from "./pages/Predict";
// import History from "./pages/History";
// import Home from "./pages/Home";
// import AssessmentHistory from "./pages/AssessmentHistory";
// import AssessmentPage from "./pages/AssessmentPage";
// export default function App() {
//   return (
//     <Router>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/predict" element={<Predict />} />
//         <Route path="/history" element={<History />} />
//         <Route path="/assessment/history" element={<AssessmentHistory />} />
//         <Route path="/assessment" element={<AssessmentPage />} />
//       </Routes>
//     </Router>
//   );
// }














import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Predict from "./pages/Predict";
import History from "./pages/History";
import Home from "./pages/Home";
import AssessmentHistory from "./pages/AssessmentHistory";
import AssessmentPage from "./pages/AssessmentPage";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("access_token");
      
      if (token) {
        try {
          // Replace with your actual backend endpoint for getting current user
          const res = await fetch("http://127.0.0.1:8000/users/me", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          if (res.ok) {
            const userData = await res.json();
            setUser(userData);
          } else {
            // If token is invalid or expired
            localStorage.removeItem("access_token");
            setUser(null);
          }
        } catch (err) {
          console.error("Auth check failed:", err);
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  // Prevent flicker by showing a dark screen while checking token
  if (loading) {
    return <div className="min-h-screen bg-slate-950" />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Router>
        {/* Pass user to Navbar so it can show Logout vs Login/Register */}
        <Navbar user={user} setUser={setUser} />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          
          {/* Protected Routes: If not logged in, redirect to login */}
          <Route 
            path="/predict" 
            element={user ? <Predict /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/history" 
            element={user ? <History /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/assessment/history" 
            element={user ? <AssessmentHistory /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/assessment" 
            element={user ? <AssessmentPage /> : <Navigate to="/login" />} 
          />
        </Routes>
      </Router>
    </div>
  );
}