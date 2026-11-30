import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { api } from "../api";

function InterviewAnalytics() {
  const [analytics, setAnalytics] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data = await api("/interview-analytics/summary");
        setAnalytics(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchAnalytics();
  }, []);

  if (error) return <p className="error">{error}</p>;

  if (!analytics) return <p className="center">Loading analytics...</p>;

  return (
    <div className="stack">
      <h2>Interview Performance Analytics</h2>

      <div className="stats">
        <div className="card stat">
          <span>{analytics.totalAttempts}</span>
          Questions Practised
        </div>

        <div className="card stat">
          <span>{analytics.averageRating}/5</span>
          Average Rating
        </div>

        <div className="card stat">
          <span>{analytics.strongestTopic}</span>
          Strongest Topic
        </div>

        <div className="card stat">
          <span>{analytics.weakestTopic}</span>
          Weakest Topic
        </div>
      </div>

      <div className="card">
        <h3>Topic-wise Performance</h3>

        {analytics.byTopic.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analytics.byTopic}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="topic" />
              <YAxis domain={[0, 5]} />
              <Tooltip />
              <Bar dataKey="averageRating" fill="#4f46e5" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="muted">
            No interview ratings yet. Practise and rate some questions first.
          </p>
        )}
      </div>

      <div className="card">
        <h3>Interview Practice History</h3>

        {analytics.history.length > 0 ? (
          <ul className="list">
            {analytics.history.slice().reverse().map((item) => (
              <li key={item._id}>
                <strong>{item.topic}</strong>
                <span className="muted"> ({item.role})</span>
                <span className="right">
                  ⭐ {item.rating}/5
                </span>
                <p className="muted">{item.question}</p>
                <small>
                  {new Date(item.createdAt).toLocaleDateString()}
                </small>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">No practice history available yet.</p>
        )}
      </div>
    </div>
  );
}

export default InterviewAnalytics;