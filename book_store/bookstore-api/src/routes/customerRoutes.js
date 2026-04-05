const express = require("express");
const router = express.Router();
const customerController = require("../controllers/customerController");

router.put("/", customerController.updateCustomerPhone);
// Route lấy thông tin khách hàng
router.get("/:user_id", customerController.getCustomerById);
router.get("/:customer_id/user", customerController.getUserByCustomerId);

module.exports = router;
