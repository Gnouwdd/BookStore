require('dotenv').config();
const path = require("path");

const express = require("express");
const multer = require("multer");
const cors = require("cors");
const userRoutes = require("./routes/userRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const bookRoutes = require("./routes/bookRoutes");
const cartRoutes = require("./routes/cartRoutes");
const customerRoutes = require("./routes/customerRoutes");
const orderRoutes = require("./routes/orderRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const promotionRoutes = require("./routes/promotionRoutes");
const voucherRoutes = require("./routes/voucherRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const authRoutes = require("./routes/authRoutes");
const momoRoutes = require("./routes/momoRoutes");

const db = require("./config/dbConnection");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors()); 

app.use("/uploads", express.static(path.join(__dirname, "uploads")));


// Tất cả API đều bắt đầu với /api
const apiRouter = express.Router();
apiRouter.use("/users", userRoutes);
apiRouter.use("/customers", customerRoutes);
apiRouter.use("/categories", categoryRoutes);
apiRouter.use("/books", bookRoutes);
apiRouter.use("/cart", cartRoutes);
apiRouter.use("/orders", orderRoutes);
apiRouter.use("/payment", paymentRoutes);
apiRouter.use("/promotions", promotionRoutes);
apiRouter.use("/vouchers", voucherRoutes);
apiRouter.use("/reviews", reviewRoutes);
apiRouter.use("/auth", authRoutes);

app.use("/api", apiRouter);
// Import routes
app.use("/api/momo", momoRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Lỗi máy chủ nội bộ" });
});
app.post("/webhook", (req, res) => {
  console.log("Nhận request từ Dialogflow:", req.body);

  const intent = req.body.queryResult.intent.displayName;
  let responseText = "Xin lỗi, tôi chưa hiểu.";

  if (intent === "Gợi ý sách mới") {
      responseText = "Bạn có thể xem sách mới tại: https://063f-2001-ee0-1ad0-cd9d-8d20-ef56-9454-ffc0.ngrok-free.app//new-books";
  } else if (intent === "Sách mua nhiều") {
      responseText = "'.";
  } else if (intent === "Theo dõi đơn hàng") {
      const orderId = req.body.queryResult.parameters["order_id"];
      responseText = `Đơn hàng #${orderId} đang được giao.`;
  }

  res.json({ fulfillmentText: responseText });
});

// Kết nối cơ sở dữ liệu & khởi động server
db.authenticate()
  .then(() => {
    console.log("✅ Database connected!");

    db.sync()
      .then(() => {
        console.log("✅ Database synchronized!");
        app.listen(PORT, () => {
          console.log(`🚀 Server is running on http://localhost:${PORT}`);
        });
      })
      .catch((syncErr) => console.error("❌ Database sync error:", syncErr));
  })
  .catch((dbErr) => console.error("❌ Database connection error:", dbErr));
