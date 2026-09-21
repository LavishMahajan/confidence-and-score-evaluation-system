// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:8000",
// });

// export const startAssessment = async (payload, token) => {
//   const res = await API.post("/assessment/start", payload, {
//     headers: { Authorization: `Bearer ${token}` },
//   });
//   return res.data;
// };

// export const submitAssessment = async (payload, token) => {
//   const res = await API.post("/assessment/submit", payload, {
//     headers: { Authorization: `Bearer ${token}` },
//   });
//   return res.data;
// };

// export async function getAssessmentHistory(token) {
//   const res = await fetch("http://localhost:8000/assessment/history", {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   });

//   if (!res.ok) throw new Error("Failed to fetch history");
//   return res.json();
// }









import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000",
});

// Add an interceptor to handle 401s globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error("Session expired or unauthorized");
      // Optional: localStorage.removeItem("access_token");
      // window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const startAssessment = async (payload, token) => {
  const res = await API.post("/assessment/start", payload, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

/**
 * @param {Object} payload 
 * @param {Array} payload.answers - MCQ indices
 * @param {Object} payload.state - Assessment metadata
 * @param {string} payload.voice_explanation - The transcript from VoiceAssessment
 */
export const submitAssessment = async (payload, token) => {
  const res = await API.post("/assessment/submit", payload, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const getAssessmentHistory = async (token) => {
  // Switched to axios for consistency
  const res = await API.get("/assessment/history", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};