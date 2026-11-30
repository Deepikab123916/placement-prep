import { useState } from "react";
import { api } from "../api";

function Interview() {
  const [role, setRole] = useState("Software Developer");
  const [difficulty, setDifficulty] = useState("Medium");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [answerLoading, setAnswerLoading] = useState({});
  const [answerErrors, setAnswerErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [ratings, setRatings] = useState({});
  const [savedRatings, setSavedRatings] = useState({});
  const [ratingErrors, setRatingErrors] = useState({});

  const generateQuestions = async () => {
    setLoading(true);
    setError("");
    setQuestions([]);
    setAnswers({});
    setAnswerErrors({});
    setRatings({});
    setSavedRatings({});
    setRatingErrors({});

    try {
      const data = await api("/interview/generate", {
        method: "POST",
        body: { role, difficulty },
      });

      setQuestions(data.questions);
    } catch (err) {
      setError(err.message || "Failed to generate questions.");
    } finally {
      setLoading(false);
    }
  };

  const generateAnswer = async (question, index) => {
    setAnswerLoading((prev) => ({ ...prev, [index]: true }));
    setAnswerErrors((prev) => ({ ...prev, [index]: "" }));

    try {
      const data = await api("/interview/answer", {
        method: "POST",
        body: { question, role },
      });

      setAnswers((prev) => ({
        ...prev,
        [index]: data.answer,
      }));
    } catch (err) {
      setAnswerErrors((prev) => ({
        ...prev,
        [index]: err.message || "Failed to generate answer.",
      }));
    } finally {
      setAnswerLoading((prev) => ({ ...prev, [index]: false }));
    }
  };

  const saveRating = async (item, index) => {
    const rating = ratings[index];

    if (!rating) {
      setRatingErrors((prev) => ({
        ...prev,
        [index]: "Please select a rating first.",
      }));
      return;
    }

    try {
      await api("/interview-analytics", {
        method: "POST",
        body: {
          role,
          difficulty,
          question: item.question,
          topic: item.topic,
          rating,
        },
      });

      setSavedRatings((prev) => ({ ...prev, [index]: true }));
      setRatingErrors((prev) => ({ ...prev, [index]: "" }));
    } catch (err) {
      setRatingErrors((prev) => ({
        ...prev,
        [index]: err.message || "Could not save rating.",
      }));
    }
  };

  return (
    <div className="interview-page">

      {/* Page heading */}
      <section className="interview-hero">
        <div>
          <span className="section-eyebrow">AI-POWERED PRACTICE</span>
          <h1>AI Interview Preparation</h1>
          <p>
            Practice real interview questions, improve your answers
            and track your performance.
          </p>
        </div>

        <div className="interview-hero-icon">✦</div>
      </section>

      {/* Interview configuration */}
      <section className="interview-setup">
        <div className="interview-section-heading">
          <div>
            <h2>Configure Your Interview</h2>
            <p>Choose your target role and preferred difficulty.</p>
          </div>
          <span className="interview-step">01 / SETUP</span>
        </div>

        <div className="interview-config-grid">
          <label>
            <span>Target Job Role</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option>Software Developer</option>
              <option>Frontend Developer</option>
              <option>Backend Developer</option>
              <option>Web Developer</option>
              <option>Data Analyst</option>
              <option>Java Developer</option>
              <option>Python Developer</option>
            </select>
          </label>

          <label>
            <span>Difficulty Level</span>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </label>
        </div>

        <div className="interview-generate-row">
          <div>
            <strong>Ready to practice?</strong>
            <small>Generate a fresh set of interview questions.</small>
          </div>

          <button
            className="interview-generate-btn"
            onClick={generateQuestions}
            disabled={loading}
          >
            {loading ? "Generating Questions..." : "✦ Generate Questions"}
          </button>
        </div>

        {error && <p className="interview-error">{error}</p>}
      </section>

      {/* Generated questions */}
      {questions.length > 0 && (
        <section className="interview-questions-section">

          <div className="interview-section-heading">
            <div>
              <span className="section-eyebrow">YOUR PRACTICE SESSION</span>
              <h2>Interview Questions</h2>
              <p>
                Role: {role} · Difficulty: {difficulty}
              </p>
            </div>

            <span className="question-count">
              {questions.length} Questions
            </span>
          </div>

          {questions.map((item, index) => (
            <article className="interview-question-card" key={index}>

              <div className="question-card-header">
                <span className="question-number">
                  QUESTION {String(index + 1).padStart(2, "0")}
                </span>

                <span className="question-topic">
                  {item.topic}
                </span>
              </div>

              <h3>{item.question}</h3>

              {/* AI Answer */}
              <div className="interview-answer-section">
                <div className="answer-heading">
                  <div>
                    <h4>AI Suggested Answer</h4>
                    <p>Learn how to structure a strong response.</p>
                  </div>

                  <span className="answer-ai-icon">✦</span>
                </div>

                <button
                  className="interview-answer-btn"
                  onClick={() => generateAnswer(item.question, index)}
                  disabled={answerLoading[index]}
                >
                  {answerLoading[index]
                    ? "Generating Answer..."
                    : answers[index]
                      ? "↻ Regenerate Answer"
                      : "✦ Generate AI Answer"}
                </button>

                {answerErrors[index] && (
                  <p className="interview-error">
                    {answerErrors[index]}
                  </p>
                )}

                {answers[index] && (
                  <div className="ai-answer-box">
                    <p>{answers[index]}</p>
                  </div>
                )}
              </div>

              {/* Self Rating */}
              <div className="interview-rating-section">
                <div>
                  <h4>Rate Your Performance</h4>
                  <p>How confidently could you answer this question?</p>
                </div>

                <div className="rating-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() =>
                        setRatings((prev) => ({
                          ...prev,
                          [index]: star,
                        }))
                      }
                      disabled={savedRatings[index]}
                      className={
                        star <= (ratings[index] || 0)
                          ? "rating-star selected"
                          : "rating-star"
                      }
                    >
                      ★
                    </button>
                  ))}
                </div>

                <small className="rating-label">
                  {ratings[index]
                    ? `${ratings[index]} / 5 selected`
                    : "Select your rating"}
                </small>

                <button
                  className="save-rating-btn"
                  type="button"
                  onClick={() => saveRating(item, index)}
                  disabled={savedRatings[index]}
                >
                  {savedRatings[index] ? "✓ Rating Saved" : "Save Rating"}
                </button>

                {ratingErrors[index] && (
                  <p className="interview-error">
                    {ratingErrors[index]}
                  </p>
                )}
              </div>

            </article>
          ))}
        </section>
      )}

      {/* Empty state */}
      {!loading && questions.length === 0 && !error && (
        <div className="interview-empty-state">
          <div>✦</div>
          <h3>Your next interview starts here</h3>
          <p>
            Select your job role and difficulty, then generate
            questions to begin practicing.
          </p>
        </div>
      )}

    </div>
  );
}

export default Interview;