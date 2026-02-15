import { useState } from "react";
import { loginUser } from "../services/auth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await loginUser(form);
      localStorage.setItem("token", res.data.token);
      navigate("/books");
    } catch (err) {
      setError(err?.response?.data?.message || "Login failed. Try again.");
    }
  };

  return (
    <section className="container auth-section">
      <form className="panel auth-panel" onSubmit={handleSubmit}>
        <h2>Welcome Back</h2>
        <p className="muted">Sign in to access your library dashboard.</p>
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
          Login
        </button>
      </form>
    </section>
  );
};

export default Login;
