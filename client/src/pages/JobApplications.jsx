import React, { useEffect, useState } from "react";
import { api } from "../api";

const initialForm = {
  company: "",
  role: "",
  applicationDate: "",
  status: "Applied",
  interviewDate: "",
  notes: "",
};

function JobApplications() {
  const [form, setForm] = useState(initialForm);
  const [applications, setApplications] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const statuses = [
    "Applied",
    "Assessment",
    "Interview",
    "Selected",
    "Rejected",
  ];

  const fetchApplications = async () => {
    try {
      const data = await api("/job-applications");
      setApplications(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Could not load applications.");
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.company.trim() || !form.role.trim()) {
      setError("Company name and job role are required.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const body = {
        ...form,
        company: form.company.trim(),
        role: form.role.trim(),
        notes: form.notes.trim(),
        applicationDate: form.applicationDate || undefined,
        interviewDate: form.interviewDate || null,
      };

      if (editingId) {
        await api("/job-applications/" + editingId, {
          method: "PUT",
          body,
        });
      } else {
        await api("/job-applications", {
          method: "POST",
          body,
        });
      }

      setForm(initialForm);
      setEditingId(null);
      await fetchApplications();
    } catch (err) {
      setError(err.message || "Could not save application.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (application) => {
    setEditingId(application._id);

    setForm({
      company: application.company || "",
      role: application.role || "",
      applicationDate: application.applicationDate
        ? application.applicationDate.slice(0, 10)
        : "",
      status: application.status || "Applied",
      interviewDate: application.interviewDate
        ? application.interviewDate.slice(0, 10)
        : "",
      notes: application.notes || "",
    });

    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
    setError("");
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    setError("");

    try {
      await api("/job-applications/" + id, {
        method: "DELETE",
      });

      await fetchApplications();
    } catch (err) {
      setError(err.message || "Could not delete application.");
    }
  };

  const getCount = (status) => {
    return applications.filter((app) => app.status === status).length;
  };

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      (app.company || "").toLowerCase().includes(search.toLowerCase()) ||
      (app.role || "").toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || app.status === filter;

    return matchesSearch && matchesFilter;
  });

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="tracker-page">
      <div className="tracker-hero">
        <div>
          <span className="tracker-eyebrow">CAREER MANAGEMENT</span>
          <h1>Job Application Tracker</h1>
          <p>
            Manage your applications, track interview progress,
            and organize your placement journey.
          </p>
        </div>
        <div className="tracker-hero-icon">💼</div>
      </div>

      <div className="tracker-stats">
        <div className="tracker-stat-card">
          <span>Total Applications</span>
          <strong>{applications.length}</strong>
        </div>

        <div className="tracker-stat-card">
          <span>Applied</span>
          <strong>{getCount("Applied")}</strong>
        </div>

        <div className="tracker-stat-card">
          <span>Assessments</span>
          <strong>{getCount("Assessment")}</strong>
        </div>

        <div className="tracker-stat-card">
          <span>Interviews</span>
          <strong>{getCount("Interview")}</strong>
        </div>

        <div className="tracker-stat-card">
          <span>Selected</span>
          <strong>{getCount("Selected")}</strong>
        </div>
      </div>

      <div className="tracker-form-card">
        <h2>{editingId ? "Edit Application" : "Add New Application"}</h2>
        <p className="tracker-description">
          Enter the details of the company and position.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="tracker-form-grid">
            <div className="tracker-field">
              <label>Company Name *</label>
              <input
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="e.g. Google"
                required
              />
            </div>

            <div className="tracker-field">
              <label>Job Role *</label>
              <input
                name="role"
                value={form.role}
                onChange={handleChange}
                placeholder="e.g. Software Developer"
                required
              />
            </div>

            <div className="tracker-field">
              <label>Application Date</label>
              <input
                type="date"
                name="applicationDate"
                value={form.applicationDate}
                onChange={handleChange}
              />
            </div>

            <div className="tracker-field">
              <label>Application Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div className="tracker-field">
              <label>Interview Date</label>
              <input
                type="date"
                name="interviewDate"
                value={form.interviewDate}
                onChange={handleChange}
              />
            </div>

            <div className="tracker-field tracker-notes-field">
              <label>Notes</label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows="3"
                placeholder="Add interview details or other notes..."
              />
            </div>
          </div>

          {error && <p className="tracker-error">{error}</p>}

          <div className="tracker-form-actions">
            <button
              type="submit"
              className="tracker-submit-btn"
              disabled={loading}
            >
              {loading
                ? "Saving..."
                : editingId
                ? "Update Application"
                : "Add Application"}
            </button>

            {editingId && (
              <button
                type="button"
                className="tracker-cancel-btn"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="tracker-list-section">
        <h2>My Applications ({applications.length})</h2>

        <div className="tracker-filters">
          <input
            type="text"
            placeholder="Search company or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {filteredApplications.length === 0 ? (
          <div className="tracker-empty-state">
            <span>📂</span>
            <h3>No applications found</h3>
            <p>Add an application or change your search filters.</p>
          </div>
        ) : (
          <div className="tracker-application-grid">
            {filteredApplications.map((application) => (
              <div
                className="tracker-application-card"
                key={application._id}
              >
                <div className="tracker-application-top">
                  <div className="tracker-company-icon">
                    {(application.company || "?").charAt(0).toUpperCase()}
                  </div>

                  <span
                    className={
                      "tracker-status " +
                      application.status.toLowerCase()
                    }
                  >
                    {application.status}
                  </span>
                </div>

                <h3>{application.company}</h3>
                <p className="tracker-role">{application.role}</p>

                <div className="tracker-date-info">
                  <p>
                    <span>📅 Applied</span>
                    <strong>{formatDate(application.applicationDate)}</strong>
                  </p>

                  {application.interviewDate && (
                    <p>
                      <span>🎤 Interview</span>
                      <strong>{formatDate(application.interviewDate)}</strong>
                    </p>
                  )}
                </div>

                {application.notes && (
                  <div className="tracker-notes">
                    <strong>Notes</strong>
                    <p>{application.notes}</p>
                  </div>
                )}

                <div className="tracker-card-actions">
                  <button
                    className="tracker-edit-btn"
                    onClick={() => handleEdit(application)}
                  >
                    Edit
                  </button>

                  <button
                    className="tracker-delete-btn"
                    onClick={() => handleDelete(application._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default JobApplications;