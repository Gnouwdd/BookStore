const Voucher = require("../models/voucher");

// 🟢 Tạo voucher mới
exports.createVoucher = async (req, res) => {
    try {
        const { code, discount, start_date, end_date, min_order_value, max_discount } = req.body;

        const newVoucher = await Voucher.create({
            code,
            discount,
            start_date,
            end_date,
            min_order_value,
            max_discount
        });

        return res.status(201).json({ message: "Tạo voucher thành công!", voucher: newVoucher });
    } catch (error) {
        console.error("❌ Lỗi khi tạo voucher:", error);
        return res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};

// 🟢 Lấy danh sách voucher
exports.getAllVouchers = async (req, res) => {
    try {
        const vouchers = await Voucher.findAll();
        return res.status(200).json(vouchers);
    } catch (error) {
        console.error("❌ Lỗi khi lấy danh sách voucher:", error);
        return res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};

// 🟢 Cập nhật voucher
exports.updateVoucher = async (req, res) => {
    try {
        const { id } = req.params;
        const { code, discount, start_date, end_date, min_order_value, max_discount } = req.body;

        const voucher = await Voucher.findByPk(id);
        if (!voucher) {
            return res.status(404).json({ message: "Không tìm thấy voucher!" });
        }

        await voucher.update({ code, discount, start_date, end_date, min_order_value, max_discount });

        return res.status(200).json({ message: "Cập nhật voucher thành công!", voucher });
    } catch (error) {
        console.error("❌ Lỗi khi cập nhật voucher:", error);
        return res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};

// 🟢 Xóa voucher
exports.deleteVoucher = async (req, res) => {
    try {
        const { id } = req.params;

        const voucher = await Voucher.findByPk(id);
        if (!voucher) {
            return res.status(404).json({ message: "Không tìm thấy voucher!" });
        }

        await voucher.destroy();
        return res.status(200).json({ message: "Xóa voucher thành công!" });
    } catch (error) {
        console.error("❌ Lỗi khi xóa voucher:", error);
        return res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};
