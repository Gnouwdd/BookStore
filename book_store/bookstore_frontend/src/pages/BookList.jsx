import React, { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../assets/styles/BookList.css";

const userId = localStorage.getItem("user_id");

const BookList = () => {
  const [categories, setCategories] = useState([]);
  const [books, setBooks] = useState([]);
  const [newBooks, setNewBooks] = useState([]);
  const [soldCounts, setSoldCounts] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState(""); 
  const [priceRange, setPriceRange] = useState(""); // Lọc theo mức giá
  const navigate = useNavigate();
  const sliderRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const categoriesResponse = await fetch("http://localhost:3000/api/categories");
        const booksResponse = await fetch("http://localhost:3000/api/books");
        const ordersResponse = await fetch("http://localhost:3000/api/orders");

        const categoriesData = await categoriesResponse.json();
        const booksData = await booksResponse.json();
        const ordersData = await ordersResponse.json();

        setCategories(categoriesData);
        setBooks(booksData);

        // Lọc sách mới theo ngày tạo
        const sortedNewBooks = [...booksData]
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
          .slice(0, 10);
        setNewBooks(sortedNewBooks);

        // Tính số lượng sách đã bán
        let soldData = {};
        ordersData.orders.forEach((order) => {
          if (order.status !== "Cancelled") {
            order.orderDetails.forEach((detail) => {
              if (!soldData[detail.book_id]) {
                soldData[detail.book_id] = 0;
              }
              soldData[detail.book_id] += detail.quantity;
            });
          }
        });
        setSoldCounts(soldData);
      } catch (error) {
        console.error("Lỗi khi tải dữ liệu:", error);
      }
    };

    fetchData();
  }, []);

  // Cuộn slider tự động
  useEffect(() => {
    const interval = setInterval(() => {
      if (sliderRef.current) {
        sliderRef.current.scrollBy({ left: 220, behavior: "smooth" });

        if (sliderRef.current.scrollLeft + sliderRef.current.clientWidth >= sliderRef.current.scrollWidth) {
          setTimeout(() => {
            sliderRef.current.scrollTo({ left: 0, behavior: "smooth" });
          }, 1000);
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Sắp xếp danh sách sách theo giá
  let sortedBooks = [...books];
  if (sortOrder === "asc") {
    sortedBooks.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "desc") {
    sortedBooks.sort((a, b) => b.price - a.price);
  }

  // Lọc sách theo mức giá
  let filteredBooks = sortedBooks;
  if (priceRange) {
    const [min, max] = priceRange.split("-").map(Number);
    filteredBooks = sortedBooks.filter(book => book.price >= min && book.price <= max);
  }

  return (
    <div>
      <div className="form">
        <div className="search-container">
          <input
            type="text"
            id="search-bar"
            placeholder="Tìm kiếm sách..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && navigate(`/booksearch?q=${searchTerm.trim()}`)}
          />
          <button onClick={() => navigate(`/booksearch?q=${searchTerm.trim()}`)}>Tìm</button>
        </div>

        <Link to={`/cart/${userId}`} className="linkwq">
          Giỏ hàng
        </Link>

        <div className="main-content">
          <div className="sidebar-wrapper">
            <aside className="sidebar">
              <h3>Danh Mục</h3>
              <ul id="category-list">
                {categories.map((category) => (
                  <li key={category.id}>
                    <button onClick={() => navigate(`/ct/${category.id}`)}>
                      {category.name}
                    </button>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="commitment-section">
              <h4>Cam Kết Của Chúng Tôi</h4>
              <ul>
                <li>✅ Chính Hãng 100%</li>
                <li>🚚 Giao Hàng Miễn Phí</li>
                <li>📦 Đổi Trả Trong 7 Ngày</li>
                <li>💳 Thanh Toán Khi Nhận Hàng</li>
                <li>📞 Hỗ Trợ 24/7</li>
              </ul>
            </div>
          </div>

          <div className="book-list-slider-wrapper">
            <div className="new-books-section">
              <h3>Sách Mới Ra Mắt</h3>
              <button className="slider-btn left" onClick={() => sliderRef.current.scrollBy({ left: -220, behavior: "smooth" })}>&#8249;</button>
              <div className="new-books-list" ref={sliderRef}>
                {newBooks.map((book) => (
                  <div key={book.id} className="new-book-card">
                    <img src={`http://localhost:3000${book.cover_image}`} alt={book.title} onClick={() => navigate(`/book/${book.id}`)} />
                    <h4>{book.title}</h4>
                    <p>Tác giả: {book.author}</p>
                    <p>Giá: {book.price.toLocaleString()} VND</p>
                  </div>
                ))}
              </div>
              <button className="slider-btn right" onClick={() => sliderRef.current.scrollBy({ left: 220, behavior: "smooth" })}>&#8250;</button>
            </div>

            {/* Bộ lọc */}
            <div className="filter-section">
              <label>Sắp xếp theo giá:</label>
              <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                <option value="">Mặc định</option>
                <option value="asc">Giá thấp đến cao</option>
                <option value="desc">Giá cao đến thấp</option>
              </select>

              <label>Lọc theo mức giá:</label>
              <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)}>
                <option value="">Tất cả</option>
                <option value="0-50000">0 - 50K</option>
                <option value="50000-100000">50K - 100K</option>
                <option value="100000-200000">100K - 200K</option>
                <option value="200000-500000">200K - 500K</option>
                <option value="500000-1000000">500K - 1 Triệu</option>
                <option value="1000000-99999999">Trên 1 Triệu</option>
              </select>
            </div>

            <div className="book-list">
              {filteredBooks.map((book) => (
                <div key={book.id} className="book-card">
                  <img src={`http://localhost:3000${book.cover_image}`} alt={book.title} onClick={() => navigate(`/book/${book.id}`)} />
                  <h4>{book.title}</h4>
                  <p>Tác giả: {book.author}</p>
                  <p>Giá: {book.price.toLocaleString()} VND</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <footer><p>&copy; 2025 BookStore. All Rights Reserved.</p></footer>
    </div>
  );
};

export default BookList;
