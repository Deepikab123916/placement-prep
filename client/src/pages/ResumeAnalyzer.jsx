import React, { useState } from "react";
import { getToken } from "../api";

function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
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

  const analyzeResume = async () => {
    if (!file) {
      setError("Please select your PDF resume first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/resume/analyze`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Resume analysis failed.");
      }

      setResult(data);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resume-page">
      <div className="resume-hero">
        <div>
          <span className="resume-eyebrow">CAREER TOOLS</span>
          <h1>Resume Analyzer</h1>
          <p>
            Analyze your resume, identify important skills, and discover
            opportunities to improve your placement readiness.
          </p>
        </div>
        <div className="resume-hero-icon">📄</div>
      </div>

      <div className="resume-upload-card">
        <div className="resume-section-heading">
          <div>
            <h2>Upload your resume</h2>
            <p>Get a quick overview of your resume's skills and keywords.</p>
          </div>
          <span className="resume-pdf-badge">PDF ONLY</span>
        </div>

        <label className="resume-dropzone">
          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            disabled={loading}
          />

          <span className="resume-upload-icon">☁️</span>
          <strong>
            {file ? file.name : "Choose your resume PDF"}
          </strong>
          <span>
            {file
              ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
              : "Click here to browse your files"}
          </span>
          <small>Maximum file size: 5 MB</small>
        </label>

        {error && <div className="resume-error">{error}</div>}

        <button
          className="resume-analyze-btn"
          onClick={analyzeResume}
          disabled={loading || !file}
        >
          {loading ? "Analyzing your resume..." : "Analyze My Resume →"}
        </button>

        <p className="resume-privacy-note">
          🔒 Your resume is processed for analysis. Avoid uploading documents
          containing information you do not wish to share.
        </p>
      </div>

      {result && (
        <div className="resume-results">
          <div className="resume-results-heading">
            <div>
              <span className="resume-eyebrow">ANALYSIS REPORT</span>
              <h2>Your Resume Overview</h2>
            </div>
            <span className="resume-success-badge">✓ Analysis complete</span>
          </div>

          <div className="resume-score-card">
            <div>
              <span>Estimated Keyword Coverage</span>
              <h2>{result.atsScore}%</h2>
              <p>
                Basic keyword coverage estimate, not a verified ATS score.
              </p>
            </div>

            <div className="resume-score-circle">
              <strong>{result.atsScore}%</strong>
              <span>Coverage</span>
            </div>
          </div>

          <div className="resume-skills-grid">
            <div className="resume-result-card">
              <div className="resume-card-heading">
                <h3>Skills Found</h3>
                <span className="resume-count found">
                  {result.foundSkills.length}
                </span>
              </div>

              <div className="resume-skill-list">
                {result.foundSkills.length ? (
                  result.foundSkills.map((skill) => (
                    <span className="resume-skill found-skill" key={skill}>
                      ✓ {skill}
                    </span>
                  ))
                ) : (
                  <p>No matching skills found.</p>
                )}
              </div>
            </div>

            <div className="resume-result-card">
              <div className="resume-card-heading">
                <h3>Skills Not Found</h3>
                <span className="resume-count missing">
                  {result.missingSkills.length}
                </span>
              </div>

              <div className="resume-skill-list">
                {result.missingSkills.length ? (
                  result.missingSkills.map((skill) => (
                    <span className="resume-skill missing-skill" key={skill}>
                      + {skill}
                    </span>
                  ))
                ) : (
                  <p>No missing skills from the analyzer's list.</p>
                )}
              </div>
            </div>
          </div>

          <div className="resume-result-card resume-suggestions">
            <h3>💡 Improvement Suggestions</h3>

            {result.suggestions.length ? (
              <ul>
                {result.suggestions.map((suggestion, index) => (
                  <li key={index}>{suggestion}</li>
                ))}
              </ul>
            ) : (
              <p>No basic section-related suggestions.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ResumeAnalyzer;