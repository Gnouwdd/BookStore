import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../assets/styles/BookList.css";

const BookSearch = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const searchTerm = queryParams.get("q");

  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      if (!searchTerm) return;
      try {
        const response = await fetch(`http://localhost:3000/api/books/name/search?q=${searchTerm}`);
        const data = await response.json();
        setBooks(data);
      } catch (error) {
        console.error("Lỗi khi tìm kiếm sách:", error);
      }
    };
    fetchBooks();
  }, [searchTerm]);

  return (
    <div className="search-results">
      <h2>Kết quả tìm kiếm cho: "{searchTerm}"</h2>
      {books.length > 0 ? (
        <div className="book-list">
          {books.map((book) => (
            <div key={book.id} className="book-card">
              <img
                src={`http://localhost:3000${book.cover_image}`}
                alt={book.title}
                onClick={() => navigate(`/book/${book.id}`)}
                style={{ cursor: "pointer" }}
              />
              <h4 onClick={() => navigate(`/book/${book.id}`)} style={{ cursor: "pointer" }}>
                {book.title}
              </h4>
              <p>Tác giả: {book.author}</p>
              <p>Giá: {book.price.toLocaleString()} VND</p>
            </div>
          ))}
        </div>
      ) : (
        <p>Không tìm thấy sách nào.</p>
      )}
    </div>
  );
};

export default BookSearch;
