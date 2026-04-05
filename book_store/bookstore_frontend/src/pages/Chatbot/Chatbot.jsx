import React, { useState } from "react";
import axios from "axios";

function Chatbot() {
  const [userMessage, setUserMessage] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const [isChatVisible, setIsChatVisible] = useState(false); // Để điều khiển hiển thị chatbot

  const sendMessage = async () => {
    if (userMessage.trim() === "") return;

    const newMessage = {
      text: userMessage,
      sender: "user",
    };

    // Cập nhật giao diện với tin nhắn của người dùng
    setChatMessages([...chatMessages, newMessage]);

    try {
      const response = await axios.post(
        "https://3c14-2405-4803-ff75-dbd0-d52c-a31a-9e62-6b03.ngrok-free.app/api/webhook", // URL của backend webhook
        { query: userMessage }
      );

      const botMessage = {
        text: response.data.result.fulfillment.speech, // Lấy câu trả lời từ Dialogflow
        sender: "bot",
      };

      // Cập nhật giao diện với tin nhắn của bot
      setChatMessages([...chatMessages, newMessage, botMessage]);
    } catch (error) {
      console.error("Error sending message to webhook:", error);
    }

    setUserMessage(""); // Xóa tin nhắn của người dùng
  };

  const toggleChatVisibility = () => {
    setIsChatVisible(!isChatVisible); // Hiển thị hoặc ẩn chatbot
  };

  return (
    <>
      {/* Nút để mở/đóng chatbot */}
      <div
        onClick={toggleChatVisibility}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          backgroundColor: "#FF4081", // Màu nền của nút
          padding: "15px", // Kích thước nút
          borderRadius: "50%",
          color: "white",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
          cursor: "pointer",
          transition: "background-color 0.3s ease",
        }}
      >
        <i
          className="fas fa-comments" // Biểu tượng chatbot
          style={{
            fontSize: "24px", // Kích thước biểu tượng
          }}
        ></i>
      </div>

      {/* Chatbot UI */}
      {isChatVisible && (
        <div
          className="chatbox-container"
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "300px",
            height: "400px",
            backgroundColor: "#fff",
            borderRadius: "10px",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
            display: "flex",
            flexDirection: "column",
            zIndex: 1000,
          }}
        >
          <div className="chat-box" style={{ flex: 1, overflowY: "auto", padding: "10px" }}>
            {chatMessages.map((message, index) => (
              <div key={index} className={`message ${message.sender}`} style={{ marginBottom: "10px" }}>
                <strong>{message.sender === "user" ? "Bạn: " : "Bot: "}</strong>
                {message.text}
              </div>
            ))}
          </div>
          <div style={{ padding: "10px", display: "flex" }}>
            <input
              type="text"
              value={userMessage}
              onChange={(e) => setUserMessage(e.target.value)}
              placeholder="Type a message..."
              style={{ flex: 1, padding: "10px", borderRadius: "5px" }}
            />
            <button
              onClick={sendMessage}
              style={{
                backgroundColor: "#FF4081",
                color: "white",
                border: "none",
                padding: "10px",
                borderRadius: "5px",
                cursor: "pointer",
                marginLeft: "10px",
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;
