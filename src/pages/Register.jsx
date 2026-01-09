import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    education: "",
    phone: "",
    address: "",
    contactDetails: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/users/register", form);
      toast.success("Account created successfully");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={styles.page}>
      {/* 🕯 Candle glow */}
      <div style={styles.candleGlow}></div>

      <form style={styles.card} onSubmit={handleSubmit}>
        <h2 style={styles.title}>Create Account</h2>

        <div style={styles.inputGroup}>
          <span style={styles.icon}>📖</span>
          <input name="name" placeholder="Full Name" onChange={handleChange} required />
        </div>

        <div style={styles.inputGroup}>
          <span style={styles.icon}>📧</span>
          <input name="email" placeholder="Email" onChange={handleChange} required />
        </div>

        <div style={styles.inputGroup}>
          <span style={styles.icon}>🔐</span>
          <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
        </div>

        <div style={styles.inputGroup}>
          <span style={styles.icon}>📜</span>
          <input name="age" type="number" placeholder="Age" onChange={handleChange} />
        </div>

        <div style={styles.inputGroup}>
          <span style={styles.icon}>🎓</span>
          <input name="education" placeholder="Education" onChange={handleChange} />
        </div>

        <div style={styles.inputGroup}>
          <span style={styles.icon}>☎️</span>
          <input name="phone" placeholder="Phone Number" onChange={handleChange} />
        </div>

        <textarea name="address" placeholder="Address" onChange={handleChange} />
        <textarea name="contactDetails" placeholder="Contact Details" onChange={handleChange} />

        <button
          type="submit"
          style={styles.button}
          onMouseOver={(e) => (e.target.style.background = "#e6c07b")}
          onMouseOut={(e) => (e.target.style.background = "#c9a26a")}
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Georgia', serif",
    position: "relative",

    /* 📚 Library + Old paper texture */
    backgroundImage:
      "linear-gradient(rgba(62,39,35,0.88), rgba(62,39,35,0.88)), url('https://images.unsplash.com/photo-1507842217343-583bb7270b66'), url('https://www.transparenttextures.com/patterns/old-paper.png')",
    backgroundSize: "cover, cover, auto",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  },

  /* 🕯 Animated candlelight glow */
  candleGlow: {
    position: "absolute",
    width: "300px",
    height: "300px",
    background: "radial-gradient(circle, rgba(255,183,77,0.25), transparent 70%)",
    animation: "flicker 3s infinite alternate",
    top: "20%",
    left: "10%"
  },

  card: {
    background: "rgba(78,52,46,0.92)",
    padding: "34px",
    borderRadius: "16px",
    width: "380px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    color: "#f5e9dc",
    boxShadow: "0 25px 50px rgba(0,0,0,0.7)",
    zIndex: 2
  },

  title: {
    textAlign: "center",
    color: "#f3d9b1",
    letterSpacing: "1px",
    marginBottom: "8px"
  },

  inputGroup: {
    display: "flex",
    alignItems: "center",
    background: "rgba(121,85,72,0.6)",
    borderRadius: "8px",
    padding: "6px 10px",
    gap: "8px"
  },

  icon: {
    fontSize: "18px"
  },

  button: {
    marginTop: "14px",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "#c9a26a",
    color: "#3e2723",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s ease"
  }
};

export default Register;
