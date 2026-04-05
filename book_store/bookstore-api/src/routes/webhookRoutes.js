// webhookRoutes.js
const express = require("express");
const axios = require("axios");
const router = express.Router();

// URL của Dialogflow webhook (Sử dụng Webhook trực tiếp nếu không cần token)
const dialogflowWebhookUrl = 'https://3c14-2405-4803-ff75-dbd0-d52c-a31a-9e62-6b03.ngrok-free.app/';  // Đây là một ví dụ, bạn cần thay thế URL nếu có

// Xử lý webhook
router.post("/", async (req, res) => {
  const { query } = req.body;

  const data = {
    query: query, // Truyền câu hỏi của người dùng
    lang: "en",   // Ngôn ngữ của câu hỏi
    sessionId: "12345"  // ID của session (có thể là ID của người dùng hoặc session mới)
  };

  try {
    const response = await axios.post(dialogflowWebhookUrl, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Trả về phản hồi từ Dialogflow
    res.json(response.data);
  } catch (error) {
    console.error("Error calling Dialogflow:", error);
    res.status(500).json({ error: "Something went wrong!" });
  }
});

module.exports = router;
