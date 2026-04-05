const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");
//Tạo giỏ hàng.
router.post("/create", cartController.createCart);

// Lấy giỏ hàng của user
router.get("/:user_id", cartController.getCart);

// Thêm sản phẩm vào giỏ hàng
router.post("/", cartController.addToCart);

// Cập nhật số lượng sản phẩm trong giỏ hàng
router.put("/", cartController.updateCartItem);

// Xóa sản phẩm khỏi giỏ hàng
router.delete("/:item_id", cartController.removeFromCart);

// Xóa toàn bộ giỏ hàng
router.delete("/clear/:user_id", cartController.clearCart);

module.exports = router;
