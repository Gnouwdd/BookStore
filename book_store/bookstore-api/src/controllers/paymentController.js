const Payment = require("../models/payment");
const Order = require("../models/order");

// 🛒 1. Tạo thanh toán mới
exports.createPayment = async (req, res) => {
  try {
    const { order_id, payment_method, transaction_id } = req.body;

    // Kiểm tra đơn hàng có tồn tại không
    const order = await Order.findByPk(order_id);
    if (!order) {
      return res.status(404).json({ message: "Đơn hàng không tồn tại" });
    }

    // Tạo thanh toán
    const payment = await Payment.create({
      order_id,
      payment_method,
      status: "Pending",
      transaction_id,
    });

    return res.status(201).json({ message: "Thanh toán đã được tạo", payment });
  } catch (error) {
    console.error("Lỗi khi tạo thanh toán:", error);
    return res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

// 📋 2. Lấy danh sách thanh toán
exports.getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.findAll();
    return res.status(200).json(payments);
  } catch (error) {
    console.error("Lỗi khi lấy danh sách thanh toán:", error);
    return res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

// 🔍 3. Lấy thông tin thanh toán theo ID
exports.getPaymentById = async (req, res) => {
  try {
    const { id } = req.params;
    const payment = await Payment.findByPk(id);

    if (!payment) {
      return res.status(404).json({ message: "Không tìm thấy thanh toán" });
    }

    return res.status(200).json(payment);
  } catch (error) {
    console.error("Lỗi khi lấy thanh toán:", error);
    return res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

// ✅ 4. Cập nhật trạng thái thanh toán
exports.updatePaymentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, transaction_id } = req.body;

    // Kiểm tra thanh toán có tồn tại không
    const payment = await Payment.findByPk(id);
    if (!payment) {
      return res.status(404).json({ message: "Không tìm thấy thanh toán" });
    }

    // Cập nhật trạng thái & transaction_id nếu có
    payment.status = status;
    if (transaction_id) {
      payment.transaction_id = transaction_id;
    }
    await payment.save();

    return res.status(200).json({ message: "Cập nhật trạng thái thành công", payment });
  } catch (error) {
    console.error("Lỗi khi cập nhật trạng thái thanh toán:", error);
    return res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};
