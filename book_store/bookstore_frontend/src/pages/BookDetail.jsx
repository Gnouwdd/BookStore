import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { addToCart } from "../api/bookApi";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../assets/styles/BookDetail.css";

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const userId = localStorage.getItem("user_id");

  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [userNames, setUserNames] = useState({});
  const [soldCount, setSoldCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookDetail = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/books/${id}`);
        if (!response.ok) throw new Error("Không thể lấy dữ liệu sách");
        const data = await response.json();
        setBook(data);
      } catch (error) {
        toast.error(error.message);
      }
    };

    const fetchReviews = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/reviews/${id}`);
        if (!response.ok) throw new Error("Không thể lấy đánh giá");
        const data = await response.json();
        setReviews(data);

        const uniqueUserIds = [...new Set(data.map((r) => r.user_id))];
        uniqueUserIds.forEach(fetchUserName);
      } catch (error) {
        console.error("Lỗi khi tải đánh giá:", error);
      }
    };

    const fetchUserName = async (user_id) => {
      try {
        if (userNames[user_id]) return;
        const res = await fetch(`http://localhost:3000/api/users/${user_id}`);
        if (!res.ok) throw new Error("Không thể lấy tên người dùng");
        const userData = await res.json();
        setUserNames((prev) => ({ ...prev, [user_id]: userData.name || "Người dùng ẩn danh" }));
      } catch (error) {
        console.error("Lỗi khi tải tên người dùng:", error);
      }
    };

    const fetchSoldCount = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/orders");
        if (!response.ok) throw new Error("Không thể lấy dữ liệu đơn hàng");
        const data = await response.json();

        const totalSold = data.orders
          .filter((order) => order.status !== "Cancelled")
          .reduce((sum, order) => {
            return sum + order.orderDetails
              .filter((detail) => detail.book_id === parseInt(id))
              .reduce((acc, detail) => acc + detail.quantity, 0);
          }, 0);

        setSoldCount(totalSold);
      } catch (error) {
        console.error("Lỗi khi tải số lượng đã bán:", error);
      }
    };

    Promise.all([fetchBookDetail(), fetchReviews(), fetchSoldCount()]).finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!userId) {
      toast.warn("Bạn cần đăng nhập để thêm vào giỏ hàng!");
      return;
    }

    if (book.stock - soldCount <= 0) {
      toast.error("Sách đã hết hàng, không thể thêm vào giỏ!");
      return;
    }

    try {
      await addToCart(userId, book.id);
      navigate(`/cart/${userId}`);
    } catch (error) {
      console.error("Lỗi khi thêm vào giỏ hàng:", error);
    }
  };

  const handleBuyNow = async () => {
    if (!userId) {
      toast.warn("Bạn cần đăng nhập để mua sách!");
      return;
    }

    try {
      await addToCart(userId, book.id, 1);
      navigate("/order", { state: { orderItems: [{ book_id: book.id, quantity: 1, price: book.price }] } });
    } catch (error) {
      console.error("Lỗi khi mua ngay:", error);
    }
  };

  if (loading) return <p>Đang tải dữ liệu...</p>;
  if (!book) return <p>Không tìm thấy sách.</p>;

  return (
    <div className="book-detail">
      <div className="book-images">
        <img className="cover-image" src={`http://localhost:3000${book.cover_image}`} alt={book.title} />
        {book.images && book.images.length > 0 && (
          <div className="additional-images">
            {book.images.map((img, index) => (
              <img key={index} className="extra-image" src={`http://localhost:3000${img.image_url}`} alt={`Ảnh ${index + 1}`} />
            ))}
          </div>
        )}
      </div>

      <div className="book-info">
        <h2>{book.title}</h2>
        <p><strong>Tác giả:</strong> {book.author}</p>
        <p><strong>Giá:</strong> {book.price.toLocaleString()} VND</p>
        <p><strong>Đã bán:</strong> {soldCount} cuốn</p>
        <p><strong>Còn lại:</strong> {Math.max(0, book.stock - soldCount)} cuốn</p>

        <div className="action-buttons">
          <button className="add-to-cart" onClick={handleAddToCart}>Thêm vào giỏ hàng</button>
          <button className="buy-now" onClick={handleBuyNow}>Mua ngay</button>
        </div>
      </div>

      <div className="reviews">
        <h3>Đánh giá từ khách hàng</h3>
        {reviews.length > 0 ? (
          <ul className="review-list">
            {reviews.map((review) => (
              <li key={review.id} className="review-item">
                <div className="review-header">
                  <span>{userNames[review.user_id] || "Đang tải..."}</span>
                  <span>⭐ {review.rating} / 5</span>
                </div>
                <p className="review-comment">{review.comment}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>Chưa có đánh giá nào.</p>
        )}
      </div>
    </div>
  );
};

export default BookDetail;
