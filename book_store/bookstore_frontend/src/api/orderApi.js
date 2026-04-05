import axios from "axios";

const API_BASE_URL = "http://localhost:3000/api/orders"; // Đường dẫn API chính

// 🛒 Tạo đơn hàng mới
export const createOrder = async (orderData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/create`, orderData);
    return response.data;
  } catch (error) {
    console.error("Lỗi khi tạo đơn hàng:", error);
    return { success: false, error: error.response?.data || "Có lỗi xảy ra" };
  }
};

// 🔄 Cập nhật trạng thái đơn hàng (Ví dụ: "Processing", "Shipped", "Delivered")
export const updateOrderStatus = async (orderId, newStatus) => {
  try {
    const response = await axios.put(`${API_BASE_URL}/${orderId}/update`, {
      status: newStatus,
    });
    return response.data;
  } catch (error) {
    console.error("Lỗi khi cập nhật đơn hàng:", error);
    return { success: false, error: error.response?.data || "Có lỗi xảy ra" };
  }
};

// ❌ Hủy đơn hàng
export const cancelOrder = async (orderId) => {
  try {
    const response = await axios.delete(`${API_BASE_URL}/${orderId}/cancel`);
    return response.data;
  } catch (error) {
    console.error("Lỗi khi hủy đơn hàng:", error);
    return { success: false, error: error.response?.data || "Có lỗi xảy ra" };
  }
};

// 📦 Lấy danh sách đơn hàng của người dùng
export const fetchUserOrders = async (userId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/user/${userId}`);
    return response.data;
  } catch (error) {
    console.error("Lỗi khi lấy danh sách đơn hàng:", error);
    return { success: false, error: error.response?.data || "Có lỗi xảy ra" };
  }
};
