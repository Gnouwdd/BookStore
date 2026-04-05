const Review = require("../models/review");

// Thêm đánh giá mới
exports.createReview = async (req, res) => {
    try {
        const { book_id, order_id, user_id, rating, comment } = req.body;
        const review = await Review.create({ book_id, order_id, user_id, rating, comment });

        res.status(201).json({ message: "Đánh giá đã được thêm", review });
    } catch (error) {
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};

exports.getReviews = async (req, res) => {
    try {
        const { book_id } = req.params;

        if (!book_id) {
            return res.status(400).json({ message: "Thiếu book_id." });
        }

        const reviews = await Review.findAll({ where: { book_id } });

        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};


// Cập nhật đánh giá
// Lấy đánh giá của một đơn hàng
exports.getReviewByOrder = async (req, res) => {
    try {
        const { order_id } = req.params;
        const review = await Review.findOne({ where: { order_id } });

        if (!review) {
            return res.status(404).json({ message: "Không tìm thấy đánh giá." });
        }
        res.status(200).json(review);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};

// Chỉnh sửa đánh giá
exports.updateReview = async (req, res) => {
    try {
        const { order_id } = req.params;
        const { rating, comment } = req.body;

        const review = await Review.findOne({ where: { order_id } });

        if (!review) {
            return res.status(404).json({ message: "Không tìm thấy đánh giá." });
        }

        await review.update({ rating, comment });

        res.status(200).json({ message: "Cập nhật đánh giá thành công.", review });
    } catch (error) {
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};


// Xóa đánh giá
exports.deleteReview = async (req, res) => {
    try {
        const { id } = req.params;

        const review = await Review.findByPk(id);
        if (!review) return res.status(404).json({ message: "Không tìm thấy đánh giá" });

        await review.destroy();

        res.status(200).json({ message: "Đánh giá đã bị xóa" });
    } catch (error) {
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};
// Kiểm tra xem đơn hàng đã có đánh giá hay chưa
exports.checkReviewExists = async (req, res) => {
    try {
        const { order_id } = req.params;

        const review = await Review.findOne({ where: { order_id } });

        if (review) {
            res.status(200).json({ reviewed: true, review });
        } else {
            res.status(200).json({ reviewed: false });
        }
    } catch (error) {
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};
// Lấy đánh giá của một đơn hàng
exports.getReviewByOrder = async (req, res) => {
    try {
        const { order_id } = req.params;
        const review = await Review.findOne({ where: { order_id } });

        if (!review) {
            return res.status(404).json({ message: "Không tìm thấy đánh giá." });
        }
        res.status(200).json(review);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};
