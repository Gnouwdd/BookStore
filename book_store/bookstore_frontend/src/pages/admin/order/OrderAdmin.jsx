import React, { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "/src/assets/styles/AdminOrder.css";


const API_URL = "http://localhost:3000/api/orders";
const API_USERS = "http://localhost:3000/api/users";
const API_CUSTOMER = "http://localhost:3000/api/customers";
const API_BOOKS = "http://localhost:3000/api/books";

const OrderAdmin = () => {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [customers, setCustomers] = useState({});
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [status, setStatus] = useState("");
  const [bookDetails, setBookDetails] = useState({});

  useEffect(() => {
    fetchOrders();
    fetchUsers();
    fetchBookById();
  }, []);
  useEffect(() => {
    if (selectedOrder && selectedOrder.orderDetails) {
      selectedOrder.orderDetails.forEach((item) => {
        fetchBookById(item.book_id);
      });
    }
  }, [selectedOrder]);
  
  const fetchBookById = async (bookId) => {
    if (!bookId || bookDetails[bookId]) return; // Nếu đã có dữ liệu thì không gọi API lại
    try {
      const res = await axios.get(`http://localhost:3000/api/books/${bookId}`);
      setBookDetails(prev => ({ ...prev, [bookId]: res.data.title }));
    } catch (error) {
      console.error(`Lỗi khi tải sách có ID ${bookId}:`, error);
      setBookDetails(prev => ({ ...prev, [bookId]: "Không xác định" }));
    }
  };
  
  const fetchUsers = async () => {
    try {
      const res = await axios.get(API_USERS);
      const filteredUsers = res.data.filter(user => user.role === "customer");
      setUsers(filteredUsers);

      const customerData = {};
      await Promise.all(
        filteredUsers.map(async (user) => {
          try {
            const customerRes = await axios.get(`${API_CUSTOMER}/${user.id}`);
            customerData[user.id] = customerRes.data.customer?.id || "N/A";
          } catch (err) {
            console.error(`Không tìm thấy customer cho user_id: ${user.id}`);
          }
        })
      );

      setCustomers(customerData);
    } catch (error) {
      console.error("Lỗi khi tải danh sách user:", error);
      toast.error("Không thể tải danh sách người dùng! ❌");
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get(API_URL);
      setOrders(res.data.orders);
    } catch (error) {
      console.error("Lỗi khi tải đơn hàng:", error);
      toast.error("Không thể tải đơn hàng! ❌");
    }
  };

  const viewOrderDetails = (order) => {
    setSelectedOrder(order);
    setStatus(order.status);
  };

  const updateStatus = async (id) => {
    try {
      await axios.put(`${API_URL}/${id}/status`, { status });
      toast.success("Cập nhật trạng thái thành công! 🎉");
      fetchOrders();
    } catch (error) {
      toast.error("Lỗi khi cập nhật trạng thái! ❌");
    }
  };

  const deleteOrder = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa đơn hàng này?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        toast.success("Xóa đơn hàng thành công! 🗑️");
        fetchOrders();
      } catch (error) {
        toast.error("Lỗi khi xóa đơn hàng! ❌");
      }
    }
  };

  return (
    <div className="order-admin">
      <h2>Quản lý đơn hàng</h2>

      <table className="order-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Khách hàng</th>
            <th>Giá trị</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>
                {users.find(user => customers[user.id] === order.customer_id)?.name || "Không xác định"}
              </td>
              <td>{order.total_price} VND</td>
              <td>{order.status}</td>
              <td>
                <button className="view-btn" onClick={() => viewOrderDetails(order)}>👁 Xem</button>
                <button className="delete-btn" onClick={() => deleteOrder(order.id)}>🗑 Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedOrder && (
        <div className="overlay">
          <div className="order-details">
            <h3>Chi tiết đơn hàng #{selectedOrder.id}</h3>
            <p><strong>Khách hàng:</strong> {users.find(user => customers[user.id] === selectedOrder.customer_id)?.name || "Không xác định"}</p>
            <p><strong>Giá trị:</strong> {selectedOrder.total_price} VND</p>
            <p><strong>Địa chỉ:</strong> {selectedOrder.address}</p>
            <p><strong>SĐT:</strong> {selectedOrder.phone_number}</p>
            <p><strong>Thanh toán:</strong> {selectedOrder.payment_method}</p>
            

            <h4>Sản phẩm trong đơn hàng:</h4>
<table className="product-table">
  <thead>
    <tr>
      <th>ID</th>
      <th>Tên sách</th>
      <th>Số lượng</th>
      <th>Giá</th>
    </tr>
  </thead>
  <tbody>
    {selectedOrder.orderDetails && selectedOrder.orderDetails.length > 0 ? (
      selectedOrder.orderDetails.map((item) => (
        <tr key={item.id}>
          <td>{item.book_id || "N/A"}</td>
          <td>{bookDetails[item.book_id] || "Đang tải..."}</td>
          <td>{item.quantity || 0}</td>
          <td>{item.price ? `${item.price} VND` : "N/A"}</td>
        </tr>
      ))
    ) : (
      <tr>
        <td colSpan="4" style={{ textAlign: "center" }}>Không có sản phẩm trong đơn hàng.</td>
      </tr>
    )}
  </tbody>
</table>
<p>
              <strong>Trạng thái:</strong>
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="Pending">Chờ xử lý</option>
                <option value="Completed">Hoàn thành</option>
                <option value="Cancelled">Đã hủy</option>
                <option value="Pending_payment">Chờ thanh toán</option>
              </select>
            </p>

            <button className="update-btn" onClick={() => updateStatus(selectedOrder.id)}>✔ Cập nhật</button>
            <button className="close-btn" onClick={() => setSelectedOrder(null)}>❌ Đóng</button>



          </div>
        </div>
      )}

      <ToastContainer position="top-right" autoClose={3000} />

      <style>
        {`
          .order-admin {
            padding: 20px;
          }

          .order-table {
            width: 100%;
            border-collapse: collapse;
          }

          .order-table th, .order-table td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: center;
          }

          .view-btn, .delete-btn {
            padding: 5px 10px;
            margin: 5px;
            border: none;
            cursor: pointer;
          }

          .view-btn {
            background-color: #007bff;
            color: white;
          }

          .delete-btn {
            background-color: #dc3545;
            color: white;
          }

          .overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .order-details {
            background: white;
            padding: 20px;
            border-radius: 10px;
            width: 400px;
            text-align: left;
          }

          .update-btn {
            background-color: #28a745;
            color: white;
            padding: 8px 12px;
            margin: 5px;
            border: none;
            cursor: pointer;
          }

          .close-btn {
            background-color: #6c757d;
            color: white;
            padding: 8px 12px;
            border: none;
            cursor: pointer;
          }

          select {
            padding: 5px;
            margin-left: 10px;
          }
        `}
      </style>
    </div>
  );
};

export default OrderAdmin;
