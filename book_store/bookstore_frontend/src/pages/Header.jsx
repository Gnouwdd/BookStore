import { useNavigate } from "react-router-dom";

const Header = () => {
  const userId = localStorage.getItem("user_id");
  const navigate = useNavigate();

  const handleOrdersClick = async () => {
    if (userId) {
      try {
        const response = await fetch(`http://localhost:3000/api/customers/${userId}`);
        const data = await response.json();

        if (data.customer && data.customer.id) {
          const customerId = data.customer.id;
          navigate(`/orders/customer/${customerId}`);
        } else {
          alert("Không tìm thấy khách hàng với user_id");
        }
      } catch (error) {
        console.error("Lỗi khi lấy customer_id:", error);
        alert("Lỗi khi lấy thông tin đơn hàng");
      }
    } else {
      alert("Bạn chưa đăng nhập!");
    }
  };

  return (
    <>
      <header
        style={{
          backgroundColor: "#4CAF50",
          padding: "10px 0",
          color: "white",
          boxShadow: "0 4px 8px rgba(47, 164, 115, 0.1)",
          top: 0,
          zIndex: 1000,
          margin: 0, // Đảm bảo không có margin hở trên
          width: "100%", // Đảm bảo header phủ đầy chiều rộng
        }}
      >
        <nav
          style={{
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            fontSize: "16px",
            margin: 0, // Đảm bảo không có margin hở
            padding: 0, // Đảm bảo không có padding dư thừa
          }}
        >
          <button
            onClick={() => navigate("/home")}
            style={buttonStyle}
          >
            Trang Chủ
          </button>
          <button
            onClick={() => navigate(`/cart/${userId}`)}
            style={buttonStyle}
          >
            Giỏ Hàng
          </button>
          <button onClick={handleOrdersClick} style={buttonStyle}>
            Đơn Hàng
          </button>
          <button onClick={() => navigate("/profile")} style={buttonStyle}>
            Cá Nhân
          </button>
          <button onClick={() => navigate("/contact")} style={buttonStyle}>
            Liên Hệ
          </button>

          {userId && (
            <div
              style={{
                color: "white",
                marginLeft: "20px",
              }}
            >
              <span>Xin chào, {userId}</span>
            </div>
          )}
        </nav>
      </header>

      {/* Chatbot Icon */}
      <div
        onClick={() => alert('Chatbot icon clicked!')}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          backgroundColor: "#FF4081", // Màu nền của nút
          padding: "15px", // Kích thước nút
          borderRadius: "50%",
          color: "white",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
          cursor: "pointer",
          transition: "background-color 0.3s ease",
        }}
      >
        <i
          className="fas fa-comments" // Biểu tượng chatbot
          style={{
            fontSize: "24px", // Kích thước biểu tượng
          }}
        ></i>
      </div>
    </>
  );
};

// Định nghĩa button style ngoài JSX để tái sử dụng
const buttonStyle = {
  backgroundColor: "transparent",
  color: "white",
  border: "none",
  padding: "10px 20px",
  cursor: "pointer",
  fontSize: "16px",
  transition: "background-color 0.3s ease",
  borderRadius: "5px",
};

export default Header;
