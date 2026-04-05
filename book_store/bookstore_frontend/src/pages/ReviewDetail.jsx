import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ReviewDetail = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [review, setReview] = useState({ rating: 0, comment: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReview = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/reviews/detail/${orderId}`);
        setReview(response.data);
      } catch {
        setError("Không thể tải đánh giá.");
      } finally {
        setLoading(false);
      }
    };

    fetchReview();
  }, [orderId]);

  const handleSaveReview = async () => {
    try {
      await axios.put(`http://localhost:3000/api/reviews/${orderId}`, review);
      alert("Cập nhật đánh giá thành công!");
      navigate(-1); // Quay lại trang trước
    } catch {
      alert("Lỗi khi cập nhật đánh giá.");
    }
  };

  if (loading) return <p>Đang tải đánh giá...</p>;

  return (
    <div style={styles.container}>
      <h2>Đánh giá đơn hàng</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <label>Điểm đánh giá (1 - 5):</label>
      <select
        value={review.rating}
        onChange={(e) => setReview({ ...review, rating: Number(e.target.value) })}
        style={styles.input}
      >
        {[1, 2, 3, 4, 5].map((num) => (
          <option key={num} value={num}>
            {num} sao
          </option>
        ))}
      </select>

      <label>Bình luận:</label>
      <textarea
        value={review.comment}
        onChange={(e) => setReview({ ...review, comment: e.target.value })}
        style={styles.textarea}
      />

      <button style={styles.saveButton} onClick={handleSaveReview}>
        Lưu đánh giá
      </button>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "600px",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    backgroundColor: "#fff",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  textarea: {
    width: "100%",
    height: "100px",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  saveButton: {
    backgroundColor: "blue",
    color: "#fff",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default ReviewDetail;
