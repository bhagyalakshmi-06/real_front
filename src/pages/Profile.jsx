import { useEffect, useState } from "react";
import api from "../api/api";
import { toast } from "react-toastify";

const Profile = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    education: "",
    age: "",
    password: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Static avatar
  const avatar = "https://picsum.photos/seed/bookavatar/150"; // keeps the image same on refresh

  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/users/profile");
      const user = res.data.user;
      setForm({
        ...form,
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        education: user.education || "",
        age: user.age || "",
      });
    } catch {
      toast.error("Failed to load profile");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    if (form.newPassword && form.newPassword !== form.confirmPassword) {
      return toast.error("Passwords do not match");
    }

    try {
      setLoading(true);
      await api.put("/users/profile", { ...form });
      toast.success("Profile updated!");
      setEditMode(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  const completion = Math.min(100, Object.values(form).filter(Boolean).length * 12);

  return (
    <div style={pageStyle(darkMode)}>
      <div style={styles.backgroundTexture}></div>
      <div style={styles.backgroundGlow}></div>

      <div style={cardStyle(darkMode)}>
        <div style={styles.headerWithAvatar}>
          <div style={avatarGlowStyle(darkMode)}>
            <img src={avatar} alt="avatar" style={styles.avatar} />
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={titleStyle(darkMode)}>📜Profile</h2>
          </div>
          <button onClick={() => setDarkMode(!darkMode)} style={styles.modeBtn(darkMode)}>
            {darkMode ? "Light" : "Dark"}
          </button>
        </div>

        <div style={progressWrapStyle(darkMode)}>
          <div style={{ ...progressStyle(darkMode), width: `${completion}%` }} />
        </div>

        <form onSubmit={handleSave} style={styles.form}>
          {["name","email","phone","address","education","age"].map((field) => (
            <input
              key={field}
              name={field}
              value={form[field]}
              onChange={handleChange}
              placeholder={`📖 ${field.charAt(0).toUpperCase() + field.slice(1)}`}
              disabled={!editMode}
              style={inputStyle(editMode, darkMode)}
            />
          ))}

          {editMode && (
            <>
              <input
                name="password"
                type="password"
                placeholder="🔐 Current Password"
                onChange={handleChange}
                style={inputStyle(editMode, darkMode)}
              />
              <input
                name="newPassword"
                type="password"
                placeholder="🗝 New Password"
                onChange={handleChange}
                style={inputStyle(editMode, darkMode)}
              />
              <input
                name="confirmPassword"
                type="password"
                placeholder="🗝 Confirm Password"
                onChange={handleChange}
                style={inputStyle(editMode, darkMode)}
              />
            </>
          )}

          <div style={styles.btnRow}>
            <button
              type="button"
              onClick={() => setEditMode(!editMode)}
              style={btnStyle(editMode ? "#8b4513" : "#a67c52")}
            >
              {editMode ? "Cancel" : "Edit"}
            </button>

            {editMode && (
              <button type="submit" disabled={loading} style={btnStyle("#c68642")}>
                {loading ? "Saving..." : "Save"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

/* ================== STYLES ================== */

const pageStyle = (darkMode) => ({
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: "'Cormorant Garamond', serif",
  position: "relative",
  backgroundColor: darkMode ? "#2b1d0e" : "#f5f0e1",
});

const cardStyle = (darkMode) => ({
  background: darkMode ? "#3c2f2f" : "rgba(255,250,240,0.95)",
  padding: "36px",
  borderRadius: "16px",
  width: "650px",
  color: darkMode ? "#f5e6c8" : "#4b3a2d",
  boxShadow: darkMode
    ? "0 20px 40px rgba(0,0,0,0.6)"
    : "0 15px 35px rgba(0,0,0,0.2)",
  border: "1px solid rgba(139,69,19,0.3)",
  zIndex: 2,
});

const titleStyle = (darkMode) => ({
  color: darkMode ? "#d4af37" : "#8b5e3c",
  letterSpacing: "1px",
  fontWeight: "bold",
  fontSize: "26px",
});

const inputStyle = (editMode, darkMode) => ({
  padding: "12px",
  borderRadius: "6px",
  border: "1px solid #a67c52",
  background: darkMode ? (editMode ? "#5a4636" : "#3c2f2f") : (editMode ? "#fffaf0" : "#f2e8dc"),
  color: darkMode ? "#f5e6c8" : "#4b3a2d",
  fontFamily: "'Georgia', serif",
});

const progressWrapStyle = (darkMode) => ({
  background: darkMode ? "#5a4636" : "#e5d9c1",
  height: "10px",
  borderRadius: "10px",
  marginBottom: "20px",
});

const progressStyle = (darkMode) => ({
  height: "100%",
  background: "linear-gradient(90deg, #d4af37, #c68642)",
  borderRadius: "10px",
  transition: "width 0.5s ease",
});

const avatarGlowStyle = (darkMode) => ({
  display: "inline-block",
  padding: "6px",
  borderRadius: "50%",
  background: darkMode
    ? "radial-gradient(circle, rgba(212,175,55,0.5), transparent 60%)"
    : "radial-gradient(circle, rgba(198,134,66,0.4), transparent 60%)",
  boxShadow: darkMode
    ? "0 0 20px rgba(212,175,55,0.7)"
    : "0 0 20px rgba(198,134,66,0.5)",
  marginRight: "16px",
});

const styles = {
  backgroundGlow: {
    position: "absolute",
    width: "500px",
    height: "500px",
    background: "radial-gradient(circle, rgba(198,134,66,0.2), transparent 70%)",
    top: "10%",
    left: "10%",
    filter: "blur(40px)",
    zIndex: 1,
  },

  backgroundTexture: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundImage:
      "url('https://www.transparenttextures.com/patterns/paper-fibers.png')",
    backgroundRepeat: "repeat",
    opacity: 0.2,
    zIndex: 0,
  },

  headerWithAvatar: {
    display: "flex",
    alignItems: "center",
    marginBottom: "20px",
  },

  avatar: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    border: "3px solid #a67c52",
    background: "#fffaf0",
    objectFit: "cover",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  btnRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "12px",
  },

  modeBtn: (dark) => ({
    background: dark ? "#d4af37" : "#ffffff",
    color: dark ? "#3c2f2f" : "#8b5e3c",
    border: "1px solid #a67c52",
    padding: "6px 14px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  }),
};

const btnStyle = (bg = "#c68642") => ({
  padding: "11px 20px",
  borderRadius: "10px",
  border: "none",
  background: bg,
  color: "#ffffff",
  fontWeight: "bold",
  cursor: "pointer",
  boxShadow: "0 6px 15px rgba(198,134,66,0.4)",
  transition: "all 0.3s ease",
});

export default Profile;
