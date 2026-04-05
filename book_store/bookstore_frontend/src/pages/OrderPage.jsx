import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const OrderPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const orderItems = location.state?.orderItems.map((item) => ({
    id: item.id, // 🛠️ Thêm ID của sản phẩm trong giỏ hàng
    book_id: item.book_id,
    quantity: item.quantity,
    price: Number(item.price),
  })) || [];
  

  const [customerInfo, setCustomerInfo] = useState({
    address: "",
    phone_number: "",
    payment_method: "MoMo",
  });
  console.log("Dữ liệu orderItems:", orderItems);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [paymentStatus, setPaymentStatus] = useState(""); // Trạng thái thanh toán

  // 🧮 Tính tổng tiền đơn hàng
  const totalPrice = orderItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setCustomerInfo({ ...customerInfo, [e.target.name]: e.target.value });
  };

  // 🛍 Xử lý đặt hàng & thanh toán MoMo
  const handlePlaceOrder = async () => {
    setLoading(true);
    setError("");
    setPaymentStatus("");

    if (!customerInfo.address || !customerInfo.phone_number) {
      setError("Vui lòng nhập đầy đủ thông tin giao hàng!");
      setLoading(false);
      return;
    }

    const user_id = Number(localStorage.getItem("user_id"));
    if (!user_id) {
      setError("Lỗi: Không tìm thấy ID người dùng, vui lòng đăng nhập lại!");
      setLoading(false);
      return;
    }

    // Xác định trạng thái đơn hàng
    const orderStatus =
      customerInfo.payment_method === "Cash on Delivery" ? "Pending" : "pending_payment";

      const orderData = {
        user_id,
        items: orderItems.map((item) => ({
          book_id: item.book_id,
          quantity: item.quantity,
          price: Number(item.price),
        })),
        total_price: totalPrice, // ✅ Gửi tổng giá trị đơn hàng
        status: orderStatus,
        address: customerInfo.address,
        phone_number: customerInfo.phone_number,
        payment_method: customerInfo.payment_method,
      };
      

    try {
      // 🟢 Gửi yêu cầu tạo đơn hàng
      const createOrderResponse = await axios.post(
        "http://localhost:3000/api/orders/create",
        orderData
      );
      if (createOrderResponse.data.success) {
        const id_order = createOrderResponse.data.order.id;
        localStorage.setItem("id_order", id_order);

        let deleteSuccess = true;

for (const item of orderItems) {
  if (!item.id) {
    console.error(`Lỗi: Không có ID sản phẩm trong giỏ hàng - ${JSON.stringify(item)}`);
    deleteSuccess = false;
    continue; // Bỏ qua sản phẩm không có ID
  }

  try {
    const deleteResponse = await axios.delete(
      `http://localhost:3000/api/cart/${item.id}`
    );
  
    console.log(`Phản hồi khi xóa sản phẩm ID ${item.id}:`, deleteResponse.data);
  
    if (deleteResponse.data?.message === "Đã xóa sản phẩm khỏi giỏ hàng") {
      console.log(`✅ Đã xóa sản phẩm ID ${item.id} khỏi giỏ hàng`);
    } else {
      console.error(`❌ Lỗi khi xóa sản phẩm ID ${item.id}:`, deleteResponse.data);
      deleteSuccess = false;
    }
  } catch (err) {
    console.error(`❌ Lỗi khi gọi API xóa sản phẩm ID ${item.id}:`, err);
    deleteSuccess = false;
  }
  
}

if (!deleteSuccess) {
  setError("Không thể xóa một số sản phẩm khỏi giỏ hàng, vui lòng kiểm tra lại!");
  setLoading(false);
  return;
}


        if (deleteSuccess) {
          if (customerInfo.payment_method === "MoMo") {
            // 🟢 Xử lý thanh toán MoMo
            const response = await axios.post(
              "http://localhost:3000/api/momo/create-payment",
              {
                amount: totalPrice,
                orderInfo: `Thanh toán đơn hàng ${new Date().getTime()}`,
              }
            );

            if (response.data.payUrl) {
              localStorage.setItem("pendingOrder", JSON.stringify(orderData));
              setPaymentStatus("Đang xử lý thanh toán...");
              window.location.href = response.data.payUrl;
            } else {
              setError("Lỗi khi tạo thanh toán MoMo!");
            }
          } else {
            // ✅ Thanh toán khi nhận hàng → Trạng thái "Pending"
            alert("Đơn hàng đã được đặt thành công!");
            navigate("/home");
          }
        } else {
          setError("Lỗi khi xóa sản phẩm khỏi giỏ hàng!");
        }
      } else {
        setError("Đặt hàng thất bại, vui lòng thử lại!");
      }
    } catch (err) {
      console.error("Lỗi khi đặt hàng:", err);
      setError("Có lỗi xảy ra, vui lòng thử lại!");
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <h1>Xác nhận đơn hàng</h1>

      <h3>Danh sách sản phẩm</h3>
      <table className="table">
        <thead>
          <tr>
            <th>ID Sách</th>
            <th>Số lượng</th>
            <th>Giá</th>
            <th>Thành tiền</th>
          </tr>
        </thead>
        <tbody>
          {orderItems.map((item) => (
            <tr key={item.book_id}>
              <td>{item.book_id}</td>
              <td>{item.quantity}</td>
              <td>{Number(item.price).toLocaleString()} VNĐ</td>
              <td>{(item.price * item.quantity).toLocaleString()} VNĐ</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h4>Tổng tiền: {Number(totalPrice).toLocaleString()} VNĐ</h4>

      {/* Nhập thông tin giao hàng */}
      <div>
        <label>Địa chỉ giao hàng:</label>
        <input
          type="text"
          name="address"
          value={customerInfo.address}
          onChange={handleChange}
          required
        />

        <label>Số điện thoại:</label>
        <input
          type="text"
          name="phone_number"
          value={customerInfo.phone_number}
          onChange={handleChange}
          required
        />

        <label>Phương thức thanh toán:</label>
        <select name="payment_method" value={customerInfo.payment_method} onChange={handleChange}>
          <option value="MoMo">Thanh toán MoMo</option>
          <option value="Cash on Delivery">Thanh toán khi nhận hàng</option>
          <option value="Bank Transfer">Chuyển khoản</option>
        </select>

        <button
          className="btn btn-success"
          onClick={handlePlaceOrder}
          disabled={loading}
        >
          {loading ? "Đang xử lý..." : "Xác nhận đặt hàng"}
        </button>

        {paymentStatus && <p style={styles.paymentStatus}>{paymentStatus}</p>} {/* Hiển thị trạng thái thanh toán */}
        {error && <p style={styles.error}>{error}</p>} {/* Hiển thị lỗi */}
      </div>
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
  error: {
    color: "red",
    marginTop: "10px",
  },
  paymentStatus: {
    color: "green",
    marginTop: "10px",
  },
};

export default OrderPage;
