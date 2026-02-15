import { useState } from "react";
import { registerUser } from "../services/auth";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await registerUser(form);
      navigate("/login");
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed. Try again.");
    }
  };

  return (
    <section className="container auth-section">
      <form className="panel auth-panel" onSubmit={handleSubmit}>
        <h2>Create Account</h2>
        <p className="muted">Start managing your books in one place.</p>
        <input
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        {error ? <p className="error-text">{error}</p> : null}
        <button className="btn btn-primary" type="submit">
          Register
        </button>
      </form>
    </section>
  );
};

export default Register;
