import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/students`
// Get all students
export const getStudents = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Get student by ID
export const getStudentById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

// Add student
export const addStudent = async (studentData) => {
  const response = await axios.post(API_URL, studentData,{withCredentials:true});
  return response.data;
};

// Update student
export const updateStudent = async (id, updatedData) => {
  const response = await axios.put(`${API_URL}/${id}`, updatedData,{withCredentials:true});
  return response.data;
};

// Delete student
export const deleteStudent = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
export const registerStudent = async (studentData) => {
  const response = await axios.post(`${API_URL}/register`, studentData,{withCredentials:true});
  return response.data;
}
export const loginStudent = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/login`, data, { withCredentials: true });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Cannot login student", { cause: error });
  }
};

// Get student profile
export const getProfile = async () => {
  try {
    const response = await axios.get(`${API_URL}/profile`, { withCredentials: true });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Cannot fetch profile", { cause: error });
  }
};

export const askAI = async (questionData) => {
  try {
    const response = await axios.post(`${API_URL}/ai`, questionData, {
      timeout: 30000,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    });
    if (!response.data?.ans) {
      throw new Error(response.data?.message || "Empty AI response received");
    }
    return response.data;
  } catch (error) {
    if (error.code === "ECONNABORTED") {
      throw new Error("AI request timed out. Please try again.", { cause: error });
    }
    if (error.response?.status === 429) {
      throw new Error("Too many AI requests. Please wait a moment and try again.", { cause: error });
    }
    throw new Error(
      error.response?.data?.message || error.message || "Failed to get AI response",
      { cause: error }
    );
  }
};
  