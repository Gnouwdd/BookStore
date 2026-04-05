const Customer = require("../models/customerModel");

exports.updateCustomerPhone = async (req, res) => {
    try {
        const { user_id, phone } = req.body;

        // Kiểm tra xem có đủ dữ liệu không
        if (!user_id || !phone) {
            return res.status(400).json({ error: "Thiếu user_id hoặc phone" });
        }

        // Tìm khách hàng theo user_id
        const customer = await Customer.findOne({ where: { user_id } });

        if (!customer) {
            return res.status(404).json({ error: "Không tìm thấy khách hàng" });
        }

        // Cập nhật số điện thoại
        customer.phone = phone;
        await customer.save();

        res.status(200).json({ message: "Cập nhật số điện thoại thành công", customer });
    } catch (error) {
        console.error("Lỗi khi cập nhật số điện thoại:", error);
        res.status(500).json({ error: "Lỗi server", details: error.message });
    }
};

// Lấy thông tin khách hàng theo user_id
exports.getCustomerById = async (req, res) => {
    try {
        const { user_id } = req.params;

        // Tìm khách hàng theo user_id
        const customer = await Customer.findOne({ where: { user_id } });
        if (!customer) {
            return res.status(404).json({ message: "Khách hàng không tồn tại" });
        }

        res.status(200).json({ customer });
    } catch (error) {
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};
// Lấy user_id từ customer_id rồi lấy thông tin User
exports.getUserByCustomerId = async (req, res) => {
    try {
        const { customer_id } = req.params;

        const customer = await Customer.findOne({
            where: { id: customer_id },
            include: [{ model: User, attributes: ["id", "name", "email", "phone"] }]
        });

        if (!customer) {
            return res.status(404).json({ error: "Không tìm thấy khách hàng" });
        }

        if (!customer.User) {
            return res.status(404).json({ error: "Không tìm thấy thông tin người dùng" });
        }

        return res.status(200).json({ user: customer.User });
    } catch (error) {
        console.error("Lỗi khi lấy thông tin user từ customer_id:", error);
        return res.status(500).json({ error: "Lỗi server", details: error.message });
    }
};

