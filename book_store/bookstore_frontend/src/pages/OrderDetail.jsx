import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const OrderDetail = () => {
  const { orderId } = useParams(); // Lấy ID đơn hàng từ URL
  const navigate = useNavigate(); // Dùng để chuyển trang

  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(""); 
  const [hasReview, setHasReview] = useState(false); // Kiểm tra đánh giá

  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        const orderResponse = await axios.get(`http://localhost:3000/api/orders/${orderId}`);
        if (orderResponse.data) {
          const fetchedOrderData = orderResponse.data.order;

          // Kiểm tra xem đơn hàng đã có đánh giá chưa
          const reviewResponse = await axios.get(`http://localhost:3000/api/reviews/check/${orderId}`);
          setHasReview(reviewResponse.data.reviewed);

          // Lấy thông tin sách từ API
          const updatedItems = await Promise.all(
            fetchedOrderData.orderDetails.map(async (item) => {
              const bookResponse = await axios.get(`http://localhost:3000/api/books/${item.book_id}`);
              return {
                ...item,
                book_name: bookResponse.data.title,
                author: bookResponse.data.author,
                price: Number(item.price).toLocaleString(),
              };
            })
          );

          setOrderData({ ...fetchedOrderData, orderDetails: updatedItems });
        }
      } catch {
        setError("Không thể tải thông tin đơn hàng.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetails();
  }, [orderId]);

  const handleCancelOrder = async () => {
    try {
      const response = await axios.put(`http://localhost:3000/api/orders/${orderId}/status`, {
        status: "Cancelled"  // 🔥 Gửi dữ liệu JSON với trạng thái hủy
      });
  
      if (response.status === 200) {
        alert("Đơn hàng đã được hủy thành công!");
        setOrderData({ ...orderData, status: "Cancelled" });
      }
    } catch (error) {
      console.error("Lỗi khi hủy đơn hàng:", error);
      alert("Lỗi khi hủy đơn hàng!");
    }
  };
  

  const handleReviewOrder = () => {
    if (hasReview) {
      navigate(`/review/view/${orderId}`); // Chuyển đến trang xem đánh giá
    } else {
      navigate(`/review/${orderId}`); // Chuyển đến trang viết đánh giá
    }
  };

  if (loading) {
    return <p>Đang tải thông tin đơn hàng...</p>;
  }

  return (
    <div style={styles.container}>
      <h1>Chi tiết đơn hàng</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {orderData && (
        <>
          <p><strong>Mã đơn hàng:</strong> {orderData.id}</p>
          <p><strong>Ngày đặt hàng:</strong> {new Date(orderData.createdAt).toLocaleString()}</p>
          <p><strong>Tình trạng đơn hàng:</strong> {orderData.status}</p>
          <p><strong>Phương thức thanh toán:</strong> {orderData.payment_method}</p>
          <p><strong>Địa chỉ giao hàng:</strong> {orderData.address}</p>
          <p><strong>Số điện thoại:</strong> {orderData.phone_number}</p>

          <h3>Danh sách sản phẩm:</h3>
          <table className="table">
            <thead>
              <tr>
                <th>ID Sách</th>
                <th>Tên Sách</th>
                <th>Tác giả</th>
                <th>Số lượng</th>
                <th>Giá</th>
                <th>Thành tiền</th>
              </tr>
            </thead>
            <tbody>
              {(orderData.orderDetails && Array.isArray(orderData.orderDetails)) ? (
                orderData.orderDetails.map((item) => (
                  <tr key={item.id}>
                    <td>{item.book_id}</td>
                    <td>{item.book_name}</td>
                    <td>{item.author}</td>
                    <td>{item.quantity}</td>
                    <td>{item.price} VNĐ</td>
                    <td>{(item.quantity * parseFloat(item.price)).toLocaleString()} VNĐ</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">Không có sản phẩm trong đơn hàng.</td>
                </tr>
              )}
            </tbody>
          </table>

          <h4><strong>Tổng tiền: {Number(orderData.total_price).toLocaleString()} VNĐ</strong></h4>

          {/* Hiển thị nút "Hủy đơn hàng" nếu đơn hàng ở trạng thái chờ */}
          {(orderData.status === "Pending" || orderData.status === "Pending_payment") && (
            <button style={styles.cancelButton} onClick={handleCancelOrder}>
              Hủy đơn hàng
            </button>
          )}

          {/* Hiển thị nút "Xem đánh giá" hoặc "Viết đánh giá" */}
          {orderData.status === "Completed" && (
  <>
    {hasReview ? (
      <button style={styles.reviewButton} onClick={() => navigate(`/review/view/${orderId}`)}>
        Xem & Chỉnh sửa đánh giá
      </button>
    ) : (
      <button style={styles.reviewButton} onClick={handleReviewOrder}>
        Đánh giá đơn hàng
      </button>
    )}
  </>
)}

         
        </>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "800px",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    backgroundColor: "#fff",
  },
  cancelButton: {
    backgroundColor: "red",
    color: "#fff",
    padding: "10px 20px",
    margin: "10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  reviewButton: {
    backgroundColor: "green",
    color: "#fff",
    padding: "10px 20px",
    margin: "10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default OrderDetail;
