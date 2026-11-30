import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import { api } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

export default function Dashboard() {
  const { user } = useAuth();

  const [summary, setSummary] = useState(null);
  const [recent, setRecent] = useState([]);

  const [streak, setStreak] = useState({
    currentStreak: 0,
    longestStreak: 0,
    totalActiveDays: 0,
  });

  const [error, setError] = useState("");

  const [form, setForm] = useState({
    type: "aptitude",
    topic: "",
    score: "",
    total: "",
  });

  const load = async () => {
    try {
      const [s, r] = await Promise.all([
        api("/progress/summary"),
        api("/progress"),
      ]);

      setSummary(s);
      setRecent(r.slice(0, 8));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    load();

    const loadStreak = async () => {
      try {
        const data = await api("/streak");
        setStreak(data);
      } catch (err) {
        console.error("Could not load streak:", err);
      }
    };

    loadStreak();
  }, []);

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const logAttempt = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api("/progress", {
        method: "POST",
        body: {
          ...form,
          score: Number(form.score),
          total: Number(form.total),
        },
      });

      setForm({
        type: "aptitude",
        topic: "",
        score: "",
        total: "",
      });

      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  if (!summary) {
    return (
      <div className="dashboard-loading">
        {error || "Loading your dashboard..."}
      </div>
    );
  }

  const statCards = [
    {
      icon: "🔥",
      value: streak.currentStreak,
      label: "Current Streak",
      description: "Keep your momentum going",
    },
    {
      icon: "🏆",
      value: streak.longestStreak,
      label: "Longest Streak",
      description: "Your personal best",
    },
    {
      icon: "📅",
      value: streak.totalActiveDays,
      label: "Active Days",
      description: "Days spent learning",
    },
    {
      icon: "📝",
      value: summary.attempts,
      label: "Total Attempts",
      description: "Your recorded practice",
    },
    {
      icon: "🎯",
      value: `${summary.accuracy}%`,
      label: "Overall Accuracy",
      description: "Your practice performance",
    },
    {
      icon: "📚",
      value: summary.byTopic[0]?.topic ?? "—",
      label: "Weakest Topic",
      description: "Area to focus on",
    },
  ];

  return (
    <div className="dashboard-page">

      {/* Dashboard heading */}
      <section className="dashboard-welcome">
        <div>
          <span className="section-eyebrow">YOUR LEARNING OVERVIEW</span>
          <h1>Hi {user.name}, welcome back! 👋</h1>
          <p>
            Preparing for {user.targetRole || "your dream role"}.
            Keep learning and stay consistent.
          </p>
        </div>

        <div className="dashboard-date">
          <span>🚀</span>
          <div>
            <strong>Keep going!</strong>
            <small>Every step counts.</small>
          </div>
        </div>
      </section>

      {error && <p className="error">{error}</p>}

      {/* Statistics */}
      <section className="dashboard-section">
        <div className="section-title">
          <div>
            <h2>Your Progress</h2>
            <p>Track your placement preparation journey.</p>
          </div>
        </div>

        <div className="dashboard-stats">
          {statCards.map((stat) => (
            <div className="dashboard-stat-card" key={stat.label}>
              <div className="stat-card-top">
                <span className="stat-icon">{stat.icon}</span>
                <span className="stat-indicator">●</span>
              </div>

              <h3>{stat.value}</h3>
              <p className="stat-label">{stat.label}</p>
              <small>{stat.description}</small>
            </div>
          ))}
        </div>
      </section>

      {/* Analytics */}
      <section className="dashboard-section">
        <div className="section-title">
          <div>
            <h2>Performance Analytics</h2>
            <p>Understand your progress through your practice data.</p>
          </div>
        </div>

        <div className="dashboard-charts">

          <div className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h3>Accuracy Over Time</h3>
                <p>Your performance trend</p>
              </div>
              <span className="panel-icon">↗</span>
            </div>

            {summary.byDay.length ? (
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={summary.byDay}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e5e7eb"
                  />
                  <XAxis dataKey="date" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="accuracy"
                    stroke="#6366f1"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="chart-empty">
                <span>📊</span>
                <p>No performance data yet.</p>
                <small>Log an attempt to see your progress.</small>
              </div>
            )}
          </div>

          <div className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h3>Accuracy By Topic</h3>
                <p>Compare your topic performance</p>
              </div>
              <span className="panel-icon">▥</span>
            </div>

            {summary.byTopic.length ? (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={summary.byTopic}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e5e7eb"
                  />
                  <XAxis dataKey="topic" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Bar
                    dataKey="accuracy"
                    fill="#6366f1"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="chart-empty">
                <span>📈</span>
                <p>No topic data yet.</p>
                <small>Start recording your practice attempts.</small>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* Practice and activity */}
      <section className="dashboard-section">
        <div className="section-title">
          <div>
            <h2>Practice & Activity</h2>
            <p>Record your progress and review recent attempts.</p>
          </div>
        </div>

        <div className="dashboard-bottom-grid">

          <form className="dashboard-panel dashboard-form" onSubmit={logAttempt}>
            <div className="panel-heading">
              <div>
                <h3>Log a Practice Attempt</h3>
                <p>Add your latest test or practice result.</p>
              </div>
              <span className="panel-icon">＋</span>
            </div>

            <label>
              Practice Type
              <select name="type" value={form.type} onChange={onChange}>
                <option value="aptitude">Aptitude</option>
                <option value="interview">Interview</option>
                <option value="resume">Resume</option>
              </select>
            </label>

            <label>
              Topic
              <input
                name="topic"
                value={form.topic}
                onChange={onChange}
                placeholder="e.g. Quantitative Aptitude"
                required
              />
            </label>

            <div className="dashboard-form-row">
              <label>
                Score
                <input
                  name="score"
                  type="number"
                  min="0"
                  value={form.score}
                  onChange={onChange}
                  required
                />
              </label>

              <label>
                Total Marks
                <input
                  name="total"
                  type="number"
                  min="1"
                  value={form.total}
                  onChange={onChange}
                  required
                />
              </label>
            </div>

            <button type="submit" className="dashboard-submit">
              Save Practice Result →
            </button>
          </form>

          <div className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h3>Recent Activity</h3>
                <p>Your latest recorded attempts.</p>
              </div>
              <span className="panel-icon">◷</span>
            </div>

            {recent.length ? (
              <ul className="dashboard-activity-list">
                {recent.map((a) => (
                  <li key={a._id}>
                    <div className="activity-icon">✓</div>

                    <div className="activity-details">
                      <strong>{a.topic}</strong>
                      <small>{a.type}</small>
                    </div>

                    <span className="activity-score">
                      {a.score}/{a.total}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="chart-empty">
                <span>📋</span>
                <p>No recent activity.</p>
                <small>Your practice attempts will appear here.</small>
              </div>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}