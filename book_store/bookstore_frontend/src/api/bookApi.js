const API_URL = "http://localhost:3000/api/books"; // Địa chỉ API
const CATEGORY_API_URL = "http://localhost:3000/api/categories"; // API lấy danh mục

// Hàm lấy danh sách sách
export const fetchBooks = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Lỗi khi tải dữ liệu");
    return await response.json();
  } catch (error) {
    console.error("Lỗi API:", error);
    return [];
  }
};

// Hàm lấy chi tiết một cuốn sách theo ID
export const fetchBookById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) throw new Error("Lỗi khi tải dữ liệu");
    return await response.json();
  } catch (error) {
    console.error("Lỗi API:", error);
    return null;
  }
};
export const addToCart = async (userId, bookId, quantity = 1) => {
  if (!userId) {
    alert("Bạn cần đăng nhập để thêm sách vào giỏ hàng!");
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/api/cart/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: userId,
        book_id: bookId,
        quantity: quantity,
      }),
    });

    const data = await response.json();
    if (response.ok) {
      alert("Sách đã được thêm vào giỏ hàng!");
    } else {
      alert("Lỗi: " + data.message);
    }
  } catch (error) {
    console.error("Lỗi khi thêm vào giỏ hàng:", error);
    alert("Không thể thêm vào giỏ hàng, vui lòng thử lại.");
  }
};

// Hàm lấy sách theo danh mục
export const fetchBooksByCategory = async (categoryId) => {
  try {
    const response = await fetch(`${API_URL}/ct/${categoryId}`);
    if (!response.ok) throw new Error("Lỗi khi tải dữ liệu");
    return await response.json();
  } catch (error) {
    console.error("Lỗi API:", error);
    return [];
  }
};
// Lấy danh sách danh mục
export const fetchCategories = async () => {
  try {
    const response = await fetch(CATEGORY_API_URL);
    if (!response.ok) throw new Error("Lỗi khi tải danh mục");
    return await response.json();
  } catch (error) {
    console.error("Lỗi API:", error);
    return [];
  }
};