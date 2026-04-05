const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require("../models");

exports.login = async (req, res) => {
    try {
        const { email, password_hash } = req.body;
        if (!email || !password_hash) {
            return res.status(400).json({ message: "Vui lòng nhập email và mật khẩu!" });
        }

        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({ message: "Tài khoản không tồn tại!" });
        }

        const isMatch = await bcrypt.compare(password_hash, user.password_hash);
        if (!isMatch) {
            return res.status(401).json({ message: "Mật khẩu không đúng!" });
        }

        const secretKey = process.env.JWT_SECRET || "fallback_secret"; // Giá trị dự phòng
        const token = jwt.sign({ userId: user.id, role: user.role }, secretKey, { expiresIn: "1h" });
        
        res.json({
            message: "Đăng nhập thành công!",
            token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};
