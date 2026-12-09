import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import DashBoard from "./pages/DashBoard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Crash from "./pages/Crash";
import AIChat from "./pages/AIChat";

import About from "./components/About";
import Student from "./components/Student";
import Setting from "./components/Settings";
import StudentDetails from "./components/StudentDetails";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() =>
    Boolean(localStorage.getItem("token"))
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Routes>
          <Route
            path="/login"
            element={<Login setIsLoggedIn={setIsLoggedIn} />}
          />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        setIsLoggedIn={setIsLoggedIn}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
      />

      <div className="flex flex-1 min-h-0">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          <div className="mx-auto max-w-7xl">
            <Routes>
              <Route path="/" element={<DashBoard />} />
              <Route path="/about" element={<About />} />
              <Route path="/student" element={<Student />} />
              <Route path="/setting" element={<Setting />} />
              <Route path="/crash" element={<Crash />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/login"
                element={<Login setIsLoggedIn={setIsLoggedIn} />}
              />
              <Route path="/ai" element={<AIChat />} />
              <Route path="/student/:id" element={<StudentDetails />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default App;
