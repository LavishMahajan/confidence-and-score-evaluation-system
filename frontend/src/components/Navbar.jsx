// import { Link, useNavigate } from "react-router-dom";

// const Navbar = () => {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("access_token");

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   return (
//     <nav style={styles.nav}>
//       <h2 style={styles.logo}>Student Confidence Predictor</h2>

//       <div style={styles.links}>
//         <Link to="/" style={styles.link}>
//           Home
//         </Link>

//         {token && (
//           <>
//             <Link to="/predict" style={styles.link}>
//               Predict
//             </Link>
//             <Link to="/history" style={styles.link}>
//               History
//             </Link>
//             <Link to="/assessment/history" style={styles.link}>
//               My Reports
//             </Link>

//             <button onClick={handleLogout} style={styles.logout}>
//               Logout
//             </button>
//           </>
//         )}

//         {!token && (
//           <>
//             <Link to="/register" style={styles.link}>
//               Register
//             </Link>
//             <Link to="/login" style={styles.link}>
//               Login
//             </Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// };

// const styles = {
//   nav: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: "14px 30px",
//     background: "#1e293b",
//     color: "#fff",
//   },
//   logo: {
//     fontSize: "18px",
//     fontWeight: "bold",
//   },
//   links: {
//     display: "flex",
//     gap: "18px",
//     alignItems: "center",
//   },
//   link: {
//     color: "#fff",
//     textDecoration: "none",
//     fontSize: "15px",
//   },
//   logout: {
//     background: "#ef4444",
//     border: "none",
//     color: "#fff",
//     padding: "6px 12px",
//     borderRadius: "4px",
//     cursor: "pointer",
//   },
// };

// export default Navbar;

import { Link, useNavigate } from "react-router-dom";

// 1. Receive user and setUser from props
const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 2. Clear both storage AND state
    localStorage.removeItem("access_token");
    if (setUser) setUser(null); 
    navigate("/login");
  };

  const navLinkClass =
    "relative text-sm font-medium text-slate-200 hover:text-teal-400 transition-colors duration-300 group";

  const underline = (
    <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-teal-400 transition-all duration-300 group-hover:w-full"></span>
  );

  return (
    <nav className="sticky top-0 z-50 w-full flex justify-between items-center px-8 py-4 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white">
      <h2
        className="text-xl font-extrabold bg-linear-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent cursor-pointer"
        onClick={() => navigate("/")}
      >
        AI Student Portal
      </h2>

      <div className="flex gap-8 items-center">
        <Link to="/" className={navLinkClass}>
          Home
          {underline}
        </Link>

        {/* 3. Use 'user' state instead of raw 'token' for cleaner UI updates */}
        {user ? (
          <>
            <Link to="/predict" className={navLinkClass}>
              Predict
              {underline}
            </Link>
            <Link to="/history" className={navLinkClass}>
              History
              {underline}
            </Link>
            <Link to="/assessment/history" className={navLinkClass}>
              My Reports
              {underline}
            </Link>
            <Link to="/assessment" className={navLinkClass}>
              New Test
              {underline}
            </Link>

            {/* User Profile Info */}
            <div className="flex items-center gap-4 ml-4 border-l border-slate-700 pl-6">
              <div className="hidden md:block text-right">
                <p className="text-xs text-slate-500 font-bold uppercase tracking-tighter">Student</p>
                <p className="text-sm font-semibold text-teal-400">{user.email?.split('@')[0] || "User"}</p>
              </div>
              <button
                onClick={handleLogout}
                className="bg-red-500/10 border border-red-500/50 text-red-500 hover:bg-red-500 hover:text-white px-4 py-1.5 rounded-lg text-sm font-bold transition-all duration-300 active:scale-95"
              >
                Logout
              </button>
            </div>
          </>
        ) : (
          <>
            <Link to="/register" className={navLinkClass}>
              Register
              {underline}
            </Link>
            <Link
              to="/login"
              className="bg-teal-500 hover:bg-teal-400 text-slate-900 px-5 py-2 rounded-lg text-sm font-bold transition-all shadow-lg shadow-teal-500/20 active:scale-95"
            >
              Login
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
