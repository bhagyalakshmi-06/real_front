import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/api";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/login", {
        email: email.trim(),
        password: password.trim(),
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      res.data.role === "admin"
        ? navigate("/admin/dashboard")
        : navigate("/home");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check credentials.");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>

      <div style={styles.container}>
        <h2 style={styles.title}>Welcome Back 📚</h2>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          <button type="submit" style={styles.btn}>
            Login
          </button>
        </form>

        <p style={styles.signupText}>
          Don’t have an account?{" "}
          <Link to="/register" style={styles.signupLink}>
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

/* ================= DARK VINTAGE STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    fontFamily: "'Georgia', serif",
  },

  overlay: {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(50, 34, 22, 0.75)", // warm brown overlay
  },

  container: {
    position: "relative",
    backgroundColor: "#2f241c",
    padding: "32px",
    width: "100%",
    maxWidth: "420px",
    borderRadius: "14px",
    boxShadow: "0 25px 50px rgba(20,10,5,0.6)",
    zIndex: 1,
    border: "1px solid #5c4432",
  },

  title: {
    textAlign: "center",
    marginBottom: "22px",
    fontSize: "26px",
    color: "#f3e8d6",
    letterSpacing: "1px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
  },

  input: {
    marginBottom: "14px",
    padding: "12px",
    fontSize: "15px",
    borderRadius: "8px",
    border: "1px solid #6b4f3a",
    backgroundColor: "#3b2c22",
    color: "#f5e6d3",
    outline: "none",
  },

  btn: {
    padding: "12px",
    backgroundColor: "#8b5a2b",
    color: "#fff7ed",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    borderRadius: "8px",
    fontWeight: "600",
    letterSpacing: "0.5px",
  },

  error: {
    color: "#f5b7b1",
    marginBottom: "12px",
    textAlign: "center",
  },

  signupText: {
    marginTop: "18px",
    textAlign: "center",
    fontSize: "14px",
    color: "#d6c2a8",
  },

  signupLink: {
    color: "#d4a373",
    fontWeight: "600",
    textDecoration: "none",
  },
};

export default Login;
