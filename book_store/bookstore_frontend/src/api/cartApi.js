const API_BASE_URL = "http://localhost:3000/api";

// Lấy giỏ hàng của user
export const fetchCart = async (userId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/cart/${userId}`);
    if (!response.ok) throw new Error("Không thể tải giỏ hàng");
    return await response.json();
  } catch (error) {
    console.error("Lỗi khi tải giỏ hàng:", error);
    return null;
  }
};

// Cập nhật số lượng sản phẩm trong giỏ hàng
export const updateCartItem = async (cartItemId, quantity) => {
    try {
      const response = await fetch("http://localhost:3000/api/cart/", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cart_item_id: cartItemId, // ID của sản phẩm trong giỏ hàng
          quantity: quantity,       // Số lượng mới
        }),
      });
  
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Không thể cập nhật số lượng");
      }
  
      return await response.json();
    } catch (error) {
      console.error("Lỗi khi cập nhật số lượng:", error);
      return null;
    }
  };
  

// Xóa sản phẩm khỏi giỏ hàng
export const deleteCartItem = async (cartItemId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/cart/${cartItemId}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Không thể xóa sản phẩm");
    return await response.json();
  } catch (error) {
    console.error("Lỗi khi xóa sản phẩm:", error);
    return null;
  }
};
