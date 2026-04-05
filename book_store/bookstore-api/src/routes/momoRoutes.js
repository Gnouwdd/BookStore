const express = require("express");
const router = express.Router();
const crypto = require("crypto");
const Order = require("../models/order"); // Model đơn hàng
const createMomoPayment = require("../controllers/momoService");

require("dotenv").config();


// Route xử lý yêu cầu thanh toán MoMo
router.post("/create-payment", async (req, res) => {
    const { amount, orderInfo, orderId } = req.body;

    try {
        const paymentResponse = await createMomoPayment(amount, orderInfo, orderId);

        if (paymentResponse.error) {
            return res.status(400).json({ success: false, message: paymentResponse.error });
        }

        // Trả về URL thanh toán MoMo
        return res.status(200).json({ success: true, payUrl: paymentResponse.payUrl });
    } catch (error) {
        console.error("Lỗi khi tạo thanh toán MoMo:", error);
        return res.status(500).json({ success: false, message: "Lỗi server" });
    }
});
module.exports = router;
