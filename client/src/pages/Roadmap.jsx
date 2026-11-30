import React, { useEffect, useState } from "react";
import { api } from "../api";

function Roadmap() {
  const initialForm = {
    title: "",
    category: "DSA",
    dueDate: "",
    notes: "",
  };

  const [form, setForm] = useState(initialForm);
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const categories = [
    "DSA",
    "Aptitude",
    "Core Subjects",
    "Interview",
    "Projects",
  ];

  const fetchTasks = async () => {
    try {
      const data = await api("/roadmap");
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Could not load roadmap tasks.");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const body = {
        ...form,
        title: form.title.trim(),
        notes: form.notes.trim(),
        dueDate: form.dueDate || null,
      };

      if (editingId) {
        await api("/roadmap/" + editingId, {
          method: "PUT",
          body,
        });
      } else {
        await api("/roadmap", {
          method: "POST",
          body,
        });
      }

      resetForm();
      await fetchTasks();
    } catch (err) {
      setError(err.message || "Could not save task.");
    } finally {
      setLoading(false);
    }
  };

  const toggleComplete = async (task) => {
    setError("");

    try {
      await api("/roadmap/" + task._id, {
        method: "PUT",
        body: { completed: !task.completed },
      });

      await fetchTasks();
    } catch (err) {
      setError(err.message || "Could not update task.");
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);

    setForm({
      title: task.title || "",
      category: task.category || "DSA",
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
      notes: task.notes || "",
    });

    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    setError("");

    try {
      await api("/roadmap/" + id, {
        method: "DELETE",
      });

      await fetchTasks();
    } catch (err) {
      setError(err.message || "Could not delete task.");
    }
  };

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = tasks.length - completedTasks;

  const progress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  const filteredTasks = tasks.filter((task) => {
    const matchesCategory =
      filter === "All" || task.category === filter;

    const matchesSearch =
      (task.title || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const formatDate = (date) => {
    if (!date) return "No deadline";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="roadmap-page">

      <div className="roadmap-hero">
        <div>
          <span className="roadmap-eyebrow">
            YOUR CAREER JOURNEY
          </span>

          <h1>Preparation Roadmap</h1>

          <p>
            Plan your preparation, stay consistent, and track
            your progress towards placement success.
          </p>
        </div>

        <div className="roadmap-hero-icon">🎯</div>
      </div>

      <div className="roadmap-stats">

        <div className="roadmap-stat-card">
          <span>Total Tasks</span>
          <strong>{tasks.length}</strong>
          <small>All preparation tasks</small>
        </div>

        <div className="roadmap-stat-card">
          <span>Completed</span>
          <strong>{completedTasks}</strong>
          <small>Tasks finished</small>
        </div>

        <div className="roadmap-stat-card">
          <span>Pending</span>
          <strong>{pendingTasks}</strong>
          <small>Tasks remaining</small>
        </div>

        <div className="roadmap-stat-card">
          <span>Overall Progress</span>
          <strong>{progress}%</strong>
          <small>Preparation progress</small>
        </div>

      </div>

      <div className="roadmap-progress-card">
        <div className="roadmap-section-heading">
          <div>
            <h2>Preparation Progress</h2>
            <p>Keep moving towards your placement goals.</p>
          </div>

          <strong>{progress}%</strong>
        </div>

        <div className="roadmap-progress-track">
          <div
            className="roadmap-progress-fill"
            style={{ width: progress + "%" }}
          />
        </div>

        <div className="roadmap-progress-footer">
          <span>{completedTasks} completed</span>
          <span>{pendingTasks} remaining</span>
        </div>
      </div>

      <div className="roadmap-form-card">

        <div className="roadmap-section-heading">
          <div>
            <h2>
              {editingId ? "Update Task" : "Create a Preparation Task"}
            </h2>

            <p>
              Break your placement preparation into manageable tasks.
            </p>
          </div>

          <span className="roadmap-form-icon">📝</span>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="roadmap-form-grid">

            <div className="roadmap-field">
              <label>Task Title *</label>

              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Complete Arrays in DSA"
                required
              />
            </div>

            <div className="roadmap-field">
              <label>Category</label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="roadmap-field">
              <label>Due Date</label>

              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
              />
            </div>

            <div className="roadmap-field roadmap-notes-field">
              <label>Notes</label>

              <textarea
                name="notes"
                rows="3"
                value={form.notes}
                onChange={handleChange}
                placeholder="Add your preparation notes..."
              />
            </div>

          </div>

          {error && (
            <p className="roadmap-error">{error}</p>
          )}

          <div className="roadmap-form-actions">

            <button
              type="submit"
              className="roadmap-submit-btn"
              disabled={loading}
            >
              {loading
                ? "Saving..."
                : editingId
                ? "Update Task"
                : "+ Add Task"}
            </button>

            {editingId && (
              <button
                type="button"
                className="roadmap-cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}

          </div>

        </form>
      </div>

      <div className="roadmap-list-section">

        <div className="roadmap-section-heading">
          <div>
            <h2>My Preparation Tasks</h2>
            <p>Manage and organize your learning goals.</p>
          </div>

          <span className="roadmap-task-count">
            {filteredTasks.length} Tasks
          </span>
        </div>

        <div className="roadmap-filters">

          <input
            type="text"
            placeholder="Search preparation tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

        </div>

        {filteredTasks.length === 0 ? (

          <div className="roadmap-empty-state">
            <span>📚</span>
            <h3>No tasks found</h3>
            <p>
              Add a new preparation task or change your search filters.
            </p>
          </div>

        ) : (

          <div className="roadmap-task-grid">

            {filteredTasks.map((task) => (

              <div
                className={
                  task.completed
                    ? "roadmap-task-card completed"
                    : "roadmap-task-card"
                }
                key={task._id}
              >

                <div className="roadmap-task-top">

                  <span className="roadmap-category-badge">
                    {task.category}
                  </span>

                  <span
                    className={
                      task.completed
                        ? "roadmap-status completed"
                        : "roadmap-status pending"
                    }
                  >
                    {task.completed ? "Completed ✓" : "Pending"}
                  </span>

                </div>

                <h3>{task.title}</h3>

                {task.notes && (
                  <p className="roadmap-task-notes">
                    {task.notes}
                  </p>
                )}

                <div className="roadmap-task-date">
                  📅 Due: {formatDate(task.dueDate)}
                </div>

                <div className="roadmap-task-actions">

                  <button
                    className="roadmap-complete-btn"
                    onClick={() => toggleComplete(task)}
                  >
                    {task.completed
                      ? "Mark Pending"
                      : "✓ Mark Completed"}
                  </button>

                  <button
                    className="roadmap-edit-btn"
                    onClick={() => handleEdit(task)}
                  >
                    Edit
                  </button>

                  <button
                    className="roadmap-delete-btn"
                    onClick={() => handleDelete(task._id)}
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

export default Roadmap;