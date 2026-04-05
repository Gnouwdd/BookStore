import React from 'react';
import { useNavigate } from 'react-router-dom';

const OrderSuccess = () => {
  const navigate = useNavigate();

  const handleViewOrderDetails = () => {
    // Lấy id_order từ localStorage (hoặc từ props, tùy thuộc vào cách bạn lưu trữ dữ liệu)
    const orderId = localStorage.getItem("id_order");

    // Chuyển hướng đến trang chi tiết đơn hàng
    if (orderId) {
      navigate(`/order-details/${orderId}`);
    } else {
      alert("Không tìm thấy thông tin đơn hàng!");
    }
  };

  return (
    <div style={styles.container}>
      <h1>Đơn hàng của bạn đã được đặt thành công!</h1>
      <p>Chúng tôi đã nhận được đơn hàng của bạn. Đơn hàng sẽ được xử lý và giao đến bạn sớm.</p>
      <p>Vui lòng kiểm tra thông tin đơn hàng trong phần "Chi tiết đơn hàng" để biết thêm thông tin về tình trạng giao hàng.</p>

      <button 
        className="btn btn-primary" 
        onClick={handleViewOrderDetails} 
        style={styles.button}>
        Xem chi tiết đơn hàng
      </button>
    </div>
  );
};

// **CSS Styles**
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
  button: {
    marginTop: "20px",
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default OrderSuccess;
