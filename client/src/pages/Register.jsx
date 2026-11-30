import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    targetRole: "Software Engineer",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await register(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="card form" onSubmit={onSubmit}>
      <h2>Create your account</h2>
      {error && <p className="error">{error}</p>}
      <label>Name
        <input name="name" value={form.name} onChange={onChange} required />
      </label>
      <label>Email
        <input name="email" type="email" value={form.email} onChange={onChange} required />
      </label>
      <label>Password (min 6 characters)
        <input name="password" type="password" minLength={6} value={form.password} onChange={onChange} required />
      </label>
      <label>Target role
        <input name="targetRole" value={form.targetRole} onChange={onChange} />
      </label>
      <button className="btn" disabled={busy}>{busy ? "Creating…" : "Register"}</button>
      <p className="muted">Already registered? <Link to="/login">Log in</Link></p>
    </form>
  );
}
