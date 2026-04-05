const API_URL = "http://localhost:3000/api/auth"; // Cấu hình API gốc

export const login = async (email, password_hash) => {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password_hash }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Đăng nhập thất bại!");
    }

    return data; // Trả về dữ liệu từ API
  } catch (error) {
    throw new Error(error.message);
  }
};
