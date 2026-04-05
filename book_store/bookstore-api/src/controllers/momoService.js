const axios = require("axios");
const crypto = require("crypto");
require("dotenv").config();

const createMomoPayment = async (amount, orderInfo) => {
    const partnerCode = process.env.MOMO_PARTNER_CODE;
    const accessKey = process.env.MOMO_ACCESS_KEY;
    const secretKey = process.env.MOMO_SECRET_KEY;
    const apiUrl = process.env.MOMO_API_URL;
    const returnUrl = process.env.MOMO_RETURN_URL;
    const notifyUrl = process.env.MOMO_NOTIFY_URL;

    const orderId = partnerCode + new Date().getTime();
    const requestId = orderId;
    const extraData = "";

    const rawSignature = `accessKey=${accessKey}&amount=${amount}&extraData=${extraData}&ipnUrl=${notifyUrl}&orderId=${orderId}&orderInfo=${orderInfo}&partnerCode=${partnerCode}&redirectUrl=${returnUrl}&requestId=${requestId}&requestType=captureWallet`;

    const signature = crypto
        .createHmac("sha256", secretKey)
        .update(rawSignature)
        .digest("hex");

    const requestBody = {
        partnerCode,
        partnerName: "Test",
        storeId: "MomoTestStore",
        requestId,
        amount,
        orderId,
        orderInfo,
        redirectUrl: returnUrl,
        ipnUrl: notifyUrl,
        lang: "vi",
        requestType: "captureWallet",
        autoCapture: true,
        extraData,
        signature,
    };

    try {
        const response = await axios.post(apiUrl, requestBody, {
            headers: { "Content-Type": "application/json" },
        });
        return response.data;
    } catch (error) {
        console.error("Lỗi khi tạo yêu cầu thanh toán:", error);
        return { error: "Không thể kết nối với MoMo" };
    }
};

module.exports = createMomoPayment;
