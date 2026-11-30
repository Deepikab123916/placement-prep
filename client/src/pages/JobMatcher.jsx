import React, { useState } from "react";
import { getToken } from "../api";

function JobMatcher() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];

    setResult(null);
    setError("");

    if (!selectedFile) {
      setFile(null);
      return;
    }

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setFile(null);
      setError("Please upload a PDF file only.");
      e.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setFile(null);
      setError("File size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setFile(selectedFile);
  };

  const matchJob = async () => {
    if (!file) {
      setError("Please upload your PDF resume first.");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Please enter the job description.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobDescription", jobDescription);

     const response = await fetch(`${import.meta.env.VITE_API_URL}/api/job-matcher/match`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Job matching failed.");
      }

      setResult(data);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="job-matcher-page">
      <div className="job-matcher-hero">
        <div>
          <span className="job-matcher-eyebrow">CAREER TOOLS</span>
          <h1>Job Description Matcher</h1>
          <p>
            Compare your resume with job requirements, discover skill gaps,
            and identify areas to improve before applying.
          </p>
        </div>
        <div className="job-matcher-hero-icon">🎯</div>
      </div>

      <div className="job-matcher-form">
        <div className="job-matcher-section-heading">
          <div>
            <h2>Compare Your Profile</h2>
            <p>Provide your resume and the job description below.</p>
          </div>
          <span className="job-matcher-badge">SMART MATCHING</span>
        </div>

        <div className="job-matcher-input-section">
          <h3>1. Upload Your Resume</h3>

          <label className="job-matcher-dropzone">
            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
              disabled={loading}
            />

            <span className="job-matcher-upload-icon">📄</span>
            <strong>
              {file ? file.name : "Choose your resume PDF"}
            </strong>
            <span>
              {file
                ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
                : "Click to browse your files"}
            </span>
            <small>PDF format • Maximum size 5 MB</small>
          </label>
        </div>

        <div className="job-matcher-input-section">
          <h3>2. Paste Job Description</h3>

          <textarea
            className="job-matcher-textarea"
            rows="9"
            value={jobDescription}
            onChange={(e) => {
              setJobDescription(e.target.value);
              setResult(null);
              setError("");
            }}
            placeholder="Paste the complete job description here, including required skills, qualifications, and responsibilities..."
            disabled={loading}
          />

          <div className="job-matcher-character-count">
            {jobDescription.length} characters
          </div>
        </div>

        {error && <div className="job-matcher-error">{error}</div>}

        <button
          className="job-matcher-submit"
          onClick={matchJob}
          disabled={loading || !file || !jobDescription.trim()}
        >
          {loading ? "Comparing your profile..." : "Match My Resume →"}
        </button>

        <p className="job-matcher-note">
          💡 Tip: Use the complete job description for a more useful
          keyword comparison.
        </p>
      </div>

      {result && (
        <div className="job-matcher-results">
          <div className="job-matcher-results-heading">
            <div>
              <span className="job-matcher-eyebrow">MATCH REPORT</span>
              <h2>Your Matching Results</h2>
            </div>
            <span className="job-matcher-success">✓ Analysis complete</span>
          </div>

          <div className="job-matcher-score-card">
            <div>
              <span>Resume-to-Job Keyword Match</span>
              <h2>{result.matchPercentage}%</h2>
              <p>
                Based on detected skills in your resume and the job description.
                This is not a prediction of hiring success.
              </p>
            </div>

            <div className="job-matcher-score-circle">
              <strong>{result.matchPercentage}%</strong>
              <span>Match</span>
            </div>
          </div>

          <div className="job-matcher-skills-grid">
            <div className="job-matcher-result-card">
              <div className="job-matcher-card-heading">
                <h3>Matched Skills</h3>
                <span className="job-matcher-count matched">
                  {result.matchedSkills.length}
                </span>
              </div>

              <div className="job-matcher-skill-list">
                {result.matchedSkills.length ? (
                  result.matchedSkills.map((skill) => (
                    <span className="job-matcher-skill matched-skill" key={skill}>
                      ✓ {skill}
                    </span>
                  ))
                ) : (
                  <p>No matching skills found.</p>
                )}
              </div>
            </div>

            <div className="job-matcher-result-card">
              <div className="job-matcher-card-heading">
                <h3>Missing Skills</h3>
                <span className="job-matcher-count missing">
                  {result.missingSkills.length}
                </span>
              </div>

              <div className="job-matcher-skill-list">
                {result.missingSkills.length ? (
                  result.missingSkills.map((skill) => (
                    <span className="job-matcher-skill missing-skill" key={skill}>
                      + {skill}
                    </span>
                  ))
                ) : (
                  <p>No missing skills detected!</p>
                )}
              </div>
            </div>
          </div>

          <div className="job-matcher-result-card job-matcher-suggestions">
            <h3>💡 Improvement Suggestions</h3>

            {result.suggestions.length ? (
              <ul>
                {result.suggestions.map((suggestion, index) => (
                  <li key={index}>{suggestion}</li>
                ))}
              </ul>
            ) : (
              <p>Your resume covers all the detected required skills.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default JobMatcher;