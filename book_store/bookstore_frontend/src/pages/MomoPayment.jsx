import React, { useState } from "react";

const MomoPayment = () => {
    const [amount, setAmount] = useState("");
    const [orderInfo, setOrderInfo] = useState("");
    const [paymentUrl, setPaymentUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handlePayment = async () => {
        setLoading(true);
        setError("");
        setPaymentUrl("");

        if (!amount || amount < 1000 || !orderInfo) {
            setError("Vui lòng nhập số tiền hợp lệ (tối thiểu 1.000 VNĐ) và mô tả đơn hàng.");
            setLoading(false);
            return;
        }

        try {
            const response = await fetch("http://localhost:3000/api/momo/create-payment", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ amount, orderInfo }),
            });

            if (!response.ok) {
                throw new Error(`Lỗi server: ${response.statusText}`);
            }

            const data = await response.json();

            if (data.payUrl) {
                setPaymentUrl(data.payUrl);
                window.location.href = data.payUrl; // Chuyển hướng đến trang thanh toán MoMo
            } else {
                setError("Lỗi khi tạo thanh toán: " + (data.message || "Không rõ nguyên nhân"));
            }
        } catch (err) {
            setError(err.message || "Lỗi kết nối đến server!");
        }

        setLoading(false);
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Thanh toán qua MoMo</h2>
            
            <input
                type="number"
                placeholder="Số tiền (VNĐ)"
                min="1000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                style={styles.input}
            />
            
            <input
                type="text"
                placeholder="Thông tin đơn hàng"
                value={orderInfo}
                onChange={(e) => setOrderInfo(e.target.value)}
                style={styles.input}
            />

            <button onClick={handlePayment} style={styles.button} disabled={loading}>
                {loading ? "Đang xử lý..." : "Thanh toán ngay"}
            </button>

            {error && <p style={styles.error}>{error}</p>}

            {paymentUrl && (
                <div style={styles.paymentLink}>
                    <h3>Nhấn vào link để thanh toán:</h3>
                    <a href={paymentUrl} target="_blank" rel="noopener noreferrer" style={styles.link}>
                        Thanh toán ngay
                    </a>
                </div>
            )}
        </div>
    );
};

// **CSS Styles**
const styles = {
    container: {
        maxWidth: "400px",
        margin: "50px auto",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        textAlign: "center",
        backgroundColor: "#fff",
    },
    title: {
        color: "#6A1B9A",
    },
    input: {
        width: "100%",
        padding: "10px",
        margin: "10px 0",
        borderRadius: "5px",
        border: "1px solid #ddd",
        fontSize: "16px",
    },
    button: {
        width: "100%",
        padding: "10px",
        backgroundColor: "#6A1B9A",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        fontSize: "18px",
    },
    error: {
        color: "red",
        marginTop: "10px",
    },
    paymentLink: {
        marginTop: "20px",
    },
    link: {
        color: "#6A1B9A",
        fontWeight: "bold",
        textDecoration: "none",
    },
};

export default MomoPayment;
