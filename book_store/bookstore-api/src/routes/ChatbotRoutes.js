const express = require("express");
const router = express.Router();
const Book = require("../models/Book");
const Order = require("../models/Order");

// API: Tìm kiếm sách theo từ khóa, tác giả, thể loại
router.get("/search", async (req, res) => {
    try {
        const { query } = req.query;
        const books = await Book.find({
            $or: [
                { title: { $regex: query, $options: "i" } },
                { author: { $regex: query, $options: "i" } },
                { genre: { $regex: query, $options: "i" } }
            ]
        });
        res.json({ books });
    } catch (error) {
        res.status(500).json({ error: "Lỗi tìm kiếm sách" });
    }
});

// API: Gợi ý sách dựa trên lịch sử tìm kiếm
router.get("/recommendations/:userId", async (req, res) => {
    try {
        const { userId } = req.params;
        const orders = await Order.find({ userId }).populate("books");
        
        const genres = {};
        orders.forEach(order => {
            order.books.forEach(book => {
                genres[book.genre] = (genres[book.genre] || 0) + 1;
            });
        });
        
        const favoriteGenre = Object.keys(genres).reduce((a, b) => genres[a] > genres[b] ? a : b, "");
        const recommendations = await Book.find({ genre: favoriteGenre }).limit(5);

        res.json({ recommendations });
    } catch (error) {
        res.status(500).json({ error: "Lỗi lấy gợi ý sách" });
    }
});

// API: Lấy chi tiết sách
router.get("/book/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        res.json({ book });
    } catch (error) {
        res.status(500).json({ error: "Lỗi lấy thông tin sách" });
    }
});

// API: Thêm sách vào giỏ hàng
router.post("/cart/add", async (req, res) => {
    try {
        const { userId, bookId } = req.body;
        await Order.updateOne(
            { userId },
            { $push: { books: bookId } },
            { upsert: true }
        );
        res.json({ message: "Đã thêm vào giỏ hàng" });
    } catch (error) {
        res.status(500).json({ error: "Lỗi thêm vào giỏ hàng" });
    }
});

module.exports = router;
