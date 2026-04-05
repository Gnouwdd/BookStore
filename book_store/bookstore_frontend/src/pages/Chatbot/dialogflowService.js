import axios from "axios";

const API_KEY = "AIzaSyDZ_iaNHKZgIvH6eFWxJJBRhAbH5mDcWxs";  // Thay bằng API Key đã tạo
const PROJECT_ID = "sound-sanctuary-454420-v2";
const SESSION_ID = "react-client-session"; // Đặt tên bất kỳ
const LANGUAGE_CODE = "vi";

// Hàm gửi tin nhắn lên Dialogflow
export const sendMessageToDialogflow = async (message) => {
    const url = `https://dialogflow.googleapis.com/v2/projects/${PROJECT_ID}/agent/sessions/${SESSION_ID}:detectIntent`;

    const requestData = {
        queryInput: {
            text: {
                text: message,
                languageCode: LANGUAGE_CODE,
            },
        },
    };

    try {
        const response = await axios.post(url, requestData, {
            headers: {
                Authorization: `Bearer ${API_KEY}`,
                "Content-Type": "application/json",
            },
        });

        return response.data.queryResult.fulfillmentText;
    } catch (error) {
        console.error("Lỗi gửi tin nhắn lên Dialogflow:", error);
        return "Xin lỗi, có lỗi xảy ra.";
    }
};
