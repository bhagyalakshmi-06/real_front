import { useEffect, useState } from "react";
import api from "../api/api";

const MyRentals = () => {
  const [rentals, setRentals] = useState([]);
  const [comments, setComments] = useState({}); // ✅ comments state

  useEffect(() => {
    const fetchRentals = async () => {
      try {
        const res = await api.get("/rentals/my");
        setRentals(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchRentals();
  }, []);

  // ✅ Handle comment change
  const handleCommentChange = (rentalId, value) => {
    setComments({ ...comments, [rentalId]: value });
  };

  if (rentals.length === 0)
    return <p style={{ padding: "40px", color: "#fff" }}>No rentals yet 📖</p>;

  return (
    <div style={styles.page}>
      <div style={styles.overlay}>
        <h2 style={styles.heading}>📚 My Rentals</h2>

        <div style={styles.grid}>
          {rentals.map((r) => (
            <div key={r._id} style={styles.card}>
              <img
                src={
                  r.book?.image ||
                  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400"
                }
                alt={r.book?.title}
                style={styles.image}
              />

              <div style={styles.info}>
                <h3 style={styles.title}>{r.book?.title}</h3>
                <p style={styles.author}>{r.book?.author}</p>

                <p>Status: <b>{r.status}</b></p>
                <p>Requested: {new Date(r.createdAt).toLocaleDateString()}</p>
                <p>
                  Returned:{" "}
                  {r.returnDate
                    ? new Date(r.returnDate).toLocaleDateString()
                    : "-"}
                </p>

                {/* 💬 SIMPLE COMMENT SECTION */}
                <div style={{ marginTop: "10px" }}>
                  <textarea
                    placeholder="Add a comment..."
                    value={comments[r._id] || ""}
                    onChange={(e) =>
                      handleCommentChange(r._id, e.target.value)
                    }
                    style={styles.commentBox}
                  />

                  {comments[r._id] && (
                    <p style={styles.commentSaved}>💬 Comment saved</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ================= STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=1600&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    fontFamily: "'Poppins', sans-serif",
  },
  overlay: {
    minHeight: "100vh",
    background: "rgba(0,0,0,0.65)",
    padding: "40px 24px",
  },
  heading: {
    fontSize: "36px",
    fontWeight: "700",
    color: "#FFD580",
    textAlign: "center",
    marginBottom: "30px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "25px",
  },
  card: {
    background: "rgba(255,255,255,0.1)",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 18px 40px rgba(0,0,0,0.25)",
    textAlign: "center",
    color: "#fff",
    backdropFilter: "blur(8px)",
  },
  image: {
    width: "100%",
    height: "300px",
    objectFit: "cover",
  },
  info: {
    padding: "14px",
  },
  title: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#FFD580",
  },
  author: {
    fontSize: "13px",
    color: "#fff3e0",
    marginBottom: "6px",
  },
  commentBox: {
    width: "100%",
    minHeight: "60px",
    padding: "6px",
    borderRadius: "6px",
    border: "none",
    outline: "none",
    fontSize: "13px",
    resize: "none",
  },
  commentSaved: {
    fontSize: "12px",
    marginTop: "5px",
    color: "#FFD580",
  },
};

export default MyRentals;


