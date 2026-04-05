import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { addToCart, fetchBooksByCategory, fetchCategories } from "../api/bookApi";
import "../assets/styles/CategoryPage.css";

const userId = localStorage.getItem("user_id"); // Lấy user_id từ localStorage

const CategoryPage = () => {
  const { categoryId } = useParams(); // Lấy ID danh mục từ URL
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]); // Danh sách danh mục
  const [books, setBooks] = useState([]); // Danh sách sách theo danh mục
  const [selectedCategory, setSelectedCategory] = useState({}); // Danh mục hiện tại

  useEffect(() => {
    // Gọi API lấy danh mục
    const loadCategories = async () => {
      const data = await fetchCategories();
      setCategories(data);
      // Tìm danh mục hiện tại dựa vào categoryId
      const currentCategory = data.find((cat) => cat.id.toString() === categoryId);
      setSelectedCategory(currentCategory || {});
    };

    // Gọi API lấy sách theo danh mục
    const loadBooks = async () => {
      const data = await fetchBooksByCategory(categoryId);
      // Cập nhật số lượng sách còn lại
      const updatedBooks = await Promise.all(
        data.map(async (book) => {
          const soldCount = await fetchSoldCount(book.id);
          return { ...book, remainingStock: book.stock - soldCount };
        })
      );
      setBooks(updatedBooks);
    };

    loadCategories();
    loadBooks();
  }, [categoryId]);

  // Hàm lấy số lượng sách đã bán
  const fetchSoldCount = async (bookId) => {
    try {
      const response = await fetch("http://localhost:3000/api/orders");
      const data = await response.json();
      let totalSold = 0;
      data.orders.forEach((order) => {
        if (order.status !== "Cancelled") {
          order.orderDetails.forEach((detail) => {
            if (detail.book_id === bookId) {
              totalSold += detail.quantity;
            }
          });
        }
      });
      return totalSold;
    } catch (error) {
      console.error("Lỗi khi tải số lượng đã bán:", error);
      return 0;
    }
  };

  return (
    <div className="container mx-auto p-4">
      {/* Hiển thị danh mục được chọn */}
      <h1 className="text-2xl font-bold text-blue-600">
        {selectedCategory.name || "Danh mục"}
      </h1>
      <p className="text-gray-700">{selectedCategory.description}</p>

      {/* Danh sách danh mục để chọn */}
      <h2 className="text-xl font-semibold mt-6">Chọn danh mục</h2>
      <div className="flex space-x-4 mt-3">
        {categories.map((category) => (
          <button
            key={category.id}
            className={`px-4 py-2 border rounded ${
              category.id.toString() === categoryId ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => navigate(`/ct/${category.id}`)}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Hiển thị danh sách sách */}
      <h2 className="text-xl font-semibold mt-6">Danh sách Sách</h2>
      <div className="book-list">
  {books.length > 0 ? (
    books.map((book) => (
      <div key={book.id} className="book-card">
        <img
          src={`http://localhost:3000${book.cover_image}`}
          alt={book.title}
          onClick={() => navigate(`/book/${book.id}`)}
          className="book-image"
        />
        <h4 onClick={() => navigate(`/book/${book.id}`)}>{book.title}</h4>
        <p>Tác giả: {book.author}</p>
        <p className="text-red-500 font-bold">
          Giá: {parseInt(book.price).toLocaleString()} VNĐ
        </p>
        {book.remainingStock > 0 ? (
          <button className="add-to-cart" onClick={() => addToCart(userId, book.id)}>Thêm vào giỏ</button>
        ) : (
          <p className="text-red-600 font-bold">Hết hàng</p>
        )}
      </div>
    ))
  ) : (
    <p className="text-gray-500">Không có sách nào trong danh mục này.</p>
  )}
</div>

    </div>
  );
};
export default CategoryPage;