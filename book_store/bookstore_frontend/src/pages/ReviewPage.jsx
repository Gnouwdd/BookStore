import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ReviewPage = () => {
  const { orderId } = useParams(); // Lấy orderId từ URL
  const navigate = useNavigate(); // Điều hướng sau khi đánh giá xong
  const [orderDetails, setOrderDetails] = useState([]);
  const [reviews, setReviews] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Lấy user_id từ localStorage
  const user = localStorage.getItem("user_id");
  const userId = user ? Number(user) : null; // Chuyển thành số nếu có dữ liệu
  
  console.log("User ID:", userId); // Kiểm tra ID trước khi gửi request
  

  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/orders/${orderId}`);
        if (response.data && response.data.order) {
          setOrderDetails(response.data.order.orderDetails);
        }
      } catch {
        setError("Không thể tải thông tin đơn hàng.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetails();
  }, [orderId]);

  const handleChange = (bookId, field, value) => {
    setReviews((prev) => ({
      ...prev,
      [bookId]: { ...prev[bookId], [field]: value },
    }));
  };

  const handleSubmit = async () => {
    try {
      const reviewPromises = orderDetails.map((item) => {
        const reviewData = {
          book_id: item.book_id,
          order_id: parseInt(orderId),
          user_id: userId, // Lấy user_id từ localStorage
          rating: reviews[item.book_id]?.rating || 5,
          comment: reviews[item.book_id]?.comment || "",
        };
        return axios.post("http://localhost:3000/api/reviews", reviewData, {
          headers: { "Content-Type": "application/json" },
        });
      });

      await Promise.all(reviewPromises);
      alert("Đánh giá đã được gửi!");
      navigate("/home");
    } catch (error) {
      console.error("Lỗi khi gửi đánh giá:", error);
      alert("Lỗi khi gửi đánh giá.");
    }
  };

  if (loading) return <p>Đang tải thông tin đơn hàng...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={styles.container}>
      <h1>Đánh giá đơn hàng</h1>
      {orderDetails.length === 0 ? (
        <p>Không có sản phẩm nào để đánh giá.</p>
      ) : (
        orderDetails.map((item) => (
          <div key={item.book_id} style={styles.reviewBox}>
            <p><strong>Sách ID:</strong> {item.book_id}</p>
            <p><strong>Số lượng:</strong> {item.quantity}</p>

            <label>Đánh giá:</label>
            <select
              value={reviews[item.book_id]?.rating || 5}
              onChange={(e) => handleChange(item.book_id, "rating", e.target.value)}
            >
              {[5, 4, 3, 2, 1].map((num) => (
                <option key={num} value={num}>{num} sao</option>
              ))}
            </select>

            <label>Bình luận:</label>
            <textarea
              value={reviews[item.book_id]?.comment || ""}
              onChange={(e) => handleChange(item.book_id, "comment", e.target.value)}
              style={styles.textarea}
            />
          </div>
        ))
      )}

      {orderDetails.length > 0 && (
        <button onClick={handleSubmit} style={styles.submitButton}>
          Gửi đánh giá
        </button>
      )}
    </div>
  );
};

// **🔹 CSS Styles**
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
  reviewBox: {
    padding: "10px",
    borderBottom: "1px solid #ccc",
    marginBottom: "15px",
  },
  textarea: {
    width: "100%",
    height: "60px",
    marginTop: "5px",
    padding: "8px",
  },
  submitButton: {
    backgroundColor: "green",
    color: "#fff",
    padding: "10px 20px",
    marginTop: "20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default ReviewPage;
