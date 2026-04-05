import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const PaymentSuccess = () => {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        // Lấy các tham số từ URL
        const queryParams = new URLSearchParams(location.search);
        const partnerCode = queryParams.get('partnerCode');
        const orderId = queryParams.get('orderId');  // Đây là orderId từ query params trong URL
        const resultCode = queryParams.get('resultCode');
        const message = queryParams.get('message');

        // Lấy order_id từ localStorage (đã lưu từ khi tạo đơn hàng)
        const storedOrderId = localStorage.getItem("id_order");

        console.log({
            partnerCode,
            orderId, // orderId từ URL (khác với order_id)
            storedOrderId, // order_id từ localStorage
            resultCode,
            message
        });

        // Kiểm tra kết quả thanh toán
        if (resultCode === "0") {
            // Nếu thanh toán thành công, gọi API cập nhật trạng thái đơn hàng với storedOrderId
            const updateOrderStatus = async () => {
                try {
                    const response = await axios.put(`http://localhost:3000/api/orders/${storedOrderId}/status`, {
                        status: "Pending", // Cập nhật trạng thái đơn hàng thành công
                    });

                    console.log("Cập nhật trạng thái đơn hàng thành công:", response.data);
                    // Sau khi cập nhật trạng thái, bạn có thể chuyển hướng người dùng đến trang khác
                    navigate("/order-success");
                } catch (error) {
                    console.error("Lỗi khi cập nhật trạng thái đơn hàng:", error);
                    // Thông báo lỗi với người dùng
                    navigate("/order-fail");
                }
            };

            updateOrderStatus();
        } else {
            console.log("Thanh toán thất bại:", message);
            // Chuyển hướng tới trang thất bại nếu thanh toán không thành công
            navigate("/order-fail");
        }
    }, [location, navigate]);

    return (
        <div>
            <h1>Thanh toán MoMo thành công!</h1>
            <p>Đang xử lý thanh toán...</p>
        </div>
    );
};

export default PaymentSuccess;
