import React, { useEffect, useState } from "react";
import { api } from "../api";

function SubmissionHistory() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const data = await api("/submissions");
        setSubmissions(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissions();
  }, []);

  if (loading) return <p>Loading submission history...</p>;

  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ padding: "25px" }}>
      <h1>Submission History</h1>
      <p>View your previous coding attempts.</p>

      {submissions.length === 0 ? (
        <p>No submissions yet. Run some code in the Code Editor!</p>
      ) : (
        submissions.map((submission) => (
          <div
            key={submission._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "18px",
              marginTop: "15px",
            }}
          >
            <h3>{submission.language.toUpperCase()}</h3>

            <p><strong>Status:</strong> {submission.status}</p>

            <p>
              <strong>Date:</strong>{" "}
              {new Date(submission.createdAt).toLocaleString()}
            </p>

            <details>
              <summary>View submitted code</summary>
              <pre style={{ overflowX: "auto" }}>
                {submission.sourceCode}
              </pre>
            </details>

            <details>
              <summary>View input</summary>
              <pre>{submission.stdin || "No custom input"}</pre>
            </details>

            <details>
              <summary>View output</summary>
              <pre style={{ overflowX: "auto" }}>
                {submission.output}
              </pre>
            </details>
          </div>
        ))
      )}
    </div>
  );
}

export default SubmissionHistory;