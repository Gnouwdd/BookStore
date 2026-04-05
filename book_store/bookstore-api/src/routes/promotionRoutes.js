const express = require("express");
const router = express.Router();
const promotionController = require("../controllers/promotionController");
const upload = require("../middlewares/upload"); // Import middleware multer

router.post("/", upload.array("images", 5), promotionController.createPromotion); // Tối đa 5 ảnh


module.exports = router;
