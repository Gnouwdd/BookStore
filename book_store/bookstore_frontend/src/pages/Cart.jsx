import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchCart, updateCartItem, deleteCartItem } from "../api/cartApi";
import "../assets/styles/Cart.css";

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]); 
  const userId = localStorage.getItem("user_id");
  const navigate = useNavigate();

  useEffect(() => {
    if (!userId) {
      alert("Bạn chưa đăng nhập!");
      return;
    }

    const loadCartData = async () => {
      const cartData = await fetchCart(userId);
      if (cartData) {
        setCart(cartData);
      }
    };

    loadCartData();
  }, [userId]);

  // Cập nhật số lượng sản phẩm
  const handleUpdateQuantity = async (cartItemId, newQuantity) => {
    if (newQuantity < 1) return;
    await updateCartItem(cartItemId, newQuantity);
    const updatedCart = await fetchCart(userId);
    setCart(updatedCart);
  };

  // Xóa sản phẩm khỏi giỏ hàng
  const handleDeleteItem = async (cartItemId) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này khỏi giỏ hàng?")) return;
    await deleteCartItem(cartItemId);
    const updatedCart = await fetchCart(userId);
    setCart(updatedCart);
  };

  // Chọn / bỏ chọn sản phẩm
  const handleSelectItem = (cartItemId) => {
    setSelectedItems((prev) =>
      prev.includes(cartItemId) ? prev.filter((id) => id !== cartItemId) : [...prev, cartItemId]
    );
  };

  // Tính tổng tiền chỉ cho sản phẩm được chọn
  const totalPrice = cart?.items
    ?.filter((item) => selectedItems.includes(item.id))
    ?.reduce((total, item) => total + Number(item.book.price) * item.quantity, 0) || 0;

  // Chuyển hướng đến trang đặt hàng
  const handleCheckout = () => {
    if (selectedItems.length === 0) {
      alert("Vui lòng chọn sản phẩm để thanh toán!");
      return;
    }

    const orderItems = cart.items
      .filter((item) => selectedItems.includes(item.id))
      .map((item) => ({
        id: item.id, 
        book_id: item.book.id,
        quantity: item.quantity,
        price: Number(item.book.price),
      }));

    console.log("Danh sách sản phẩm cần thanh toán:", orderItems);

    navigate("/order", {
      state: { orderItems },
    });
  };

  if (!cart) return <p>Đang tải giỏ hàng...</p>;

  return (
    <div>
      <h1>Giỏ hàng của bạn</h1>
      {cart.items.length === 0 ? (
        <p>Giỏ hàng trống</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Chọn</th>
              <th>Tên sách</th>
              <th>Số lượng</th>
              <th>Giá</th>
              <th>Thành tiền</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {cart.items.map((item) => (
              <tr key={item.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item.id)}
                    onChange={() => handleSelectItem(item.id)}
                  />
                </td>
                <td>{item.book.title}</td>
                <td>
                  <button onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}>-</button>
                  <input
                    type="number"
                    value={item.quantity}
                    min="1"
                    onChange={(e) => handleUpdateQuantity(item.id, parseInt(e.target.value))}
                    style={{ width: "50px", textAlign: "center" }}
                  />
                  <button onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                </td>
                <td>{Number(item.book.price).toLocaleString()} VNĐ</td>
                <td>{(Number(item.book.price) * item.quantity).toLocaleString()} VNĐ</td>
                <td>
                  <button onClick={() => handleDeleteItem(item.id)} className="btn btn-danger">Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h4 className="text-end">Tổng tiền: {Number(totalPrice).toLocaleString()} VNĐ</h4>

      <div className="text-end">
        <button className="btn btn-success btn-lg" disabled={selectedItems.length === 0} onClick={handleCheckout}>
          Thanh toán sản phẩm đã chọn
        </button>
      </div>

      <a href="/home" className="btn btn-primary mt-3">Tiếp tục mua sắm</a>
    </div>
  );
};

export default Cart;
