const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/reviewController");

router.post("/", reviewController.createReview);
router.get("/:book_id", reviewController.getReviews);
router.get("/detail/:order_id", reviewController.getReviewByOrder);
router.put("/:order_id", reviewController.updateReview);
router.delete("/:id", reviewController.deleteReview);
router.get("/check/:order_id", reviewController.checkReviewExists);

module.exports = router;
