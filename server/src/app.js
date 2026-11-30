const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/progress", require("./routes/progress"));
app.use("/api/interview", require("./routes/interview"));
app.use("/api/interview-analytics", require("./routes/interviewAnalytics"));
app.use("/api/resume", require("./routes/resume"));
app.use("/api/dsa", require("./routes/dsa"));
app.use("/api/execute", require("./routes/execute"));
app.use("/api/submissions", require("./routes/submissions"));
app.use("/api/streak", require("./routes/streak"));
app.use("/api/job-matcher", require("./routes/jobMatcher"));
app.use("/api/job-applications", require("./routes/jobApplications"));
app.use("/api/roadmap", require("./routes/roadmap"));
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Something went wrong on the server" });
});

module.exports = app;
