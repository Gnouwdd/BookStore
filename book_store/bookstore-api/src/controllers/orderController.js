const Order = require("../models/order");
const OrderDetail = require("../models/orderDetail");
const Customer = require("../models/customerModel");
const Book = require("../models/book");

// Tạo đơn hàng mới
exports.createOrder = async (req, res) => {
  console.log("📩 Dữ liệu nhận được:", req.body); // Kiểm tra log

  try {
    const { user_id, items, total_price, address, status, phone_number, payment_method } = req.body;

    // 🔍 Tìm `customer_id` từ `user_id`
    const customer = await Customer.findOne({ where: { user_id } });
    if (!customer) {
      return res.status(404).json({ message: "Không tìm thấy khách hàng" });
    }
    const customer_id = customer.id; // Lấy `customer_id`

    // 📝 Tạo đơn hàng với tổng tiền từ JSON
    const order = await Order.create({
      customer_id,
      total_price, // Lấy từ JSON
      address,
      phone_number,
      payment_method,
      status
    });

    // 📌 Thêm chi tiết đơn hàng
    for (const item of items) {
      await OrderDetail.create({
        order_id: order.id,
        book_id: item.book_id,
        quantity: item.quantity,
        price: item.price, // Lấy giá từ JSON
      });
    }

    res.status(201).json({ success: true, message: "Đơn hàng đã tạo thành công", order });
  } catch (error) {
    console.error("Lỗi khi tạo đơn hàng:", error);
    res.status(500).json({ success: false, message: "Lỗi server", error: error.message });
  }
};


// Lấy danh sách tất cả đơn hàng
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [{ model: OrderDetail, as: "orderDetails" }],
    });
    res.status(200).json({ orders });
  } catch (error) {
    console.error("Lỗi khi lấy danh sách đơn hàng:", error);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

// Lấy chi tiết đơn hàng theo ID
exports.getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.findByPk(id, {
      include: [{ model: OrderDetail, as: "orderDetails" }],
    });

    if (!order) {
      return res.status(404).json({ message: "Đơn hàng không tồn tại" });
    }

    res.status(200).json({ order });
  } catch (error) {
    console.error("Lỗi khi lấy đơn hàng:", error);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

// Cập nhật trạng thái đơn hàng
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findByPk(id);
    if (!order) {
      return res.status(404).json({ message: "Đơn hàng không tồn tại" });
    }

    order.status = status;
    await order.save();

    res.status(200).json({ message: "Cập nhật trạng thái thành công", order });
  } catch (error) {
    console.error("Lỗi khi cập nhật trạng thái:", error);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

// Xóa đơn hàng
exports.deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.findByPk(id);

    if (!order) {
      return res.status(404).json({ message: "Đơn hàng không tồn tại" });
    }

    await order.destroy();
    res.status(200).json({ message: "Đơn hàng đã bị xóa" });
  } catch (error) {
    console.error("Lỗi khi xóa đơn hàng:", error);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};
// Lấy danh sách đơn hàng theo customer_id
exports.getOrdersByCustomerId = async (req, res) => {
  try {
    const { customer_id } = req.params;

    // Kiểm tra xem khách hàng có tồn tại không
    const customer = await Customer.findByPk(customer_id);
    if (!customer) {
      return res.status(404).json({ message: "Khách hàng không tồn tại" });
    }

    // Lấy tất cả đơn hàng của khách hàng
    const orders = await Order.findAll({
      where: { customer_id },
      include: [{ model: OrderDetail, as: "orderDetails" }],
    });

    if (orders.length === 0) {
      return res.status(404).json({ message: "Không có đơn hàng nào của khách hàng này" });
    }

    res.status(200).json({ orders });
  } catch (error) {
    console.error("Lỗi khi lấy danh sách đơn hàng theo customer_id:", error);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};