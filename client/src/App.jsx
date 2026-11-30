import { Routes, Route, Navigate, NavLink, Link } from "react-router-dom";
import { useAuth } from "./AuthContext.jsx";
import "./App.css";

import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Interview from "./pages/Interview";
import DSAPractice from "./pages/DSAPractice";
import CodeEditor from "./pages/CodeEditor";
import SubmissionHistory from "./pages/SubmissionHistory";
import InterviewAnalytics from "./pages/InterviewAnalytics";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import JobMatcher from "./pages/JobMatcher";
import JobApplications from "./pages/JobApplications";
import Roadmap from "./pages/Roadmap";

const navigation = [
  { path: "/dashboard", label: "Dashboard", icon: "▦" },
  { path: "/interview", label: "AI Interview", icon: "✦" },
  { path: "/dsa", label: "DSA Practice", icon: "⌘" },
  { path: "/code-editor", label: "Code Editor", icon: "⌨" },
  { path: "/submissions", label: "Submission History", icon: "◷" },
  { path: "/interview-analytics", label: "Interview Analytics", icon: "▥" },
  { path: "/resume-analyzer", label: "Resume Analyzer", icon: "▤" },
  { path: "/job-matcher", label: "Job Matcher", icon: "◎" },
  { path: "/job-applications", label: "Job Tracker", icon: "▣" },
  { path: "/roadmap", label: "Preparation Roadmap", icon: "☷" },
];

export default function App() {
  const { user, logout } = useAuth();

  return (
    <div className={user ? "app-shell" : "auth-shell"}>
      {user && (
        <aside className="sidebar">
          <LinkBrand />

          <p className="sidebar-heading">WORKSPACE</p>

          <nav className="sidebar-nav">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  isActive ? "sidebar-link active" : "sidebar-link"
                }
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="sidebar-bottom">
            <div className="user-info">
              <div className="user-avatar">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <strong>{user.name}</strong>
                <small>Student Account</small>
              </div>
            </div>

            <button className="logout-button" onClick={logout}>
              Log out
            </button>
          </div>
        </aside>
      )}

      <div className="main-area">
        {user && (
          <header className="topbar">
            <div>
              <span className="topbar-label">PLACEMENT PREPARATION</span>
              <h2>Welcome back, {user.name}!</h2>
            </div>
            <span className="status-badge">● Your workspace</span>
          </header>
        )}

        <main className={user ? "page-content" : "auth-content"}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/interview"
              element={
                <ProtectedRoute>
                  <Interview />
                </ProtectedRoute>
              }
            />

            <Route
              path="/interview-analytics"
              element={
                <ProtectedRoute>
                  <InterviewAnalytics />
                </ProtectedRoute>
              }
            />

            <Route
              path="/resume-analyzer"
              element={
                <ProtectedRoute>
                  <ResumeAnalyzer />
                </ProtectedRoute>
              }
            />

            <Route
              path="/job-matcher"
              element={
                <ProtectedRoute>
                  <JobMatcher />
                </ProtectedRoute>
              }
            />

            <Route
              path="/job-applications"
              element={
                <ProtectedRoute>
                  <JobApplications />
                </ProtectedRoute>
              }
            />

            <Route
              path="/roadmap"
              element={
                <ProtectedRoute>
                  <Roadmap />
                </ProtectedRoute>
              }
            />

            <Route
              path="/dsa"
              element={
                <ProtectedRoute>
                  <DSAPractice />
                </ProtectedRoute>
              }
            />

            <Route
              path="/code-editor"
              element={
                <ProtectedRoute>
                  <CodeEditor />
                </ProtectedRoute>
              }
            />

            <Route
              path="/submissions"
              element={
                <ProtectedRoute>
                  <SubmissionHistory />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function LinkBrand() {
  return (
    <Link to="/dashboard" className="sidebar-brand">
      <span className="brand-icon">P</span>
      <span>PlacementPrep</span>
    </Link>
  );
}