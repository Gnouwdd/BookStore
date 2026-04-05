const express = require("express");
const router = express.Router();
const bookController = require("../controllers/bookController");
const upload = require("../middlewares/upload"); // Import middleware upload

// Lấy danh sách sách
router.get("/", bookController.getAllBooks);

// Lấy thông tin sách theo ID
router.get("/:id", bookController.getBookById);
router.get("/ct/:category_id", bookController.getBooksByCategory);

// Thêm sách mới (1 ảnh bìa + nhiều ảnh phụ)
router.post(
  "/",
  upload.fields([
    { name: "cover_image", maxCount: 1 }, 
    { name: "images", maxCount: 10 }
  ]),
  bookController.createBook
);

// Cập nhật sách
router.put(
  "/:id",
  upload.fields([{ name: "cover_image", maxCount: 1 }, { name: "images" }]),
  bookController.updateBook
);
// Xóa sách
router.delete("/:id", bookController.deleteBook);

// Tìm kiếm sách theo tên (dùng query string: `/api/books/search?q=...`)
router.get("/name/search", bookController.getBookByName); // ✅ Dùng query string thay vì params
router.get("/author/sr", bookController.getBooksByAuthor);

module.exports = router;
