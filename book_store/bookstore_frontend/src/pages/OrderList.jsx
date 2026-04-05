import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const OrderList = () => {
  const { customerId } = useParams();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All"); // Bộ lọc trạng thái

  const statusLabels = {
    All: "Tất cả",
    Pending: "Chờ xử lý",
    Completed: "Hoàn thành",
    Cancelled: "Đã hủy",
    Pending_payment: "Đang chờ thanh toán",
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/orders/customer/${customerId}`);
        if (response.data.orders) {
          setOrders(response.data.orders);
        }
      } catch {
        setError("Không thể tải danh sách đơn hàng.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [customerId]);

  // Lọc danh sách đơn hàng theo trạng thái
  const filteredOrders =
    selectedStatus === "All"
      ? orders
      : orders.filter((order) => order.status === selectedStatus);

  return (
    <div className="order-list">
      <h2>Danh Sách Đơn Hàng</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Bộ lọc trạng thái đơn hàng */}
      <div className="status-filter">
        {Object.keys(statusLabels).map((status) => (
          <button
            key={status}
            className={selectedStatus === status ? "active" : ""}
            onClick={() => setSelectedStatus(status)}
          >
            {statusLabels[status]}
          </button>
        ))}
      </div>

      {loading ? (
        <p>Đang tải danh sách đơn hàng...</p>
      ) : filteredOrders.length === 0 ? (
        <p>Không có đơn hàng nào.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Mã Đơn Hàng</th>
              <th>Ngày Đặt</th>
              <th>Trạng Thái</th>
              <th>Tổng Tiền</th>
              <th>Chi Tiết</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{new Date(order.createdAt).toLocaleString()}</td>
                <td>{statusLabels[order.status]}</td>
                <td>{Number(order.total_price).toLocaleString()} VNĐ</td>
                <td>
                  <Link to={`/order-details/${order.id}`}>Xem Chi Tiết</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <ToastContainer />
    </div>
  );
};

export default OrderList;
