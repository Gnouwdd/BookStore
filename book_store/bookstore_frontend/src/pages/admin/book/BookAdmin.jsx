import "/src/assets/styles/BookAdmin.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const BookAdmin = () => {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [soldCounts, setSoldCounts] = useState({});

  useEffect(() => {
    axios.get("http://localhost:3000/api/books")
      .then(response => {
        setBooks(response.data);
        setFilteredBooks(response.data);
        fetchSoldCounts(response.data);
      })
      .catch(error => console.error("Lỗi khi lấy danh sách sách:", error));

    axios.get("http://localhost:3000/api/categories")
      .then(response => setCategories(response.data))
      .catch(error => console.error("Lỗi khi lấy danh mục:", error));
  }, []);

  const fetchSoldCounts = async (books) => {
    try {
      const response = await axios.get("http://localhost:3000/api/orders");
      const orders = response.data.orders;
      let soldCountsTemp = {};

      orders.forEach(order => {
        if (order.status !== "Cancelled") {
          order.orderDetails.forEach(detail => {
            if (soldCountsTemp[detail.book_id]) {
              soldCountsTemp[detail.book_id] += detail.quantity;
            } else {
              soldCountsTemp[detail.book_id] = detail.quantity;
            }
          });
        }
      });

      setSoldCounts(soldCountsTemp);
    } catch (error) {
      console.error("Lỗi khi tải số lượng đã bán:", error);
    }
  };

  useEffect(() => {
    let filtered = books;

    if (selectedCategory) {
      filtered = filtered.filter(book => book.category_id === parseInt(selectedCategory));
    }

    if (search) {
      filtered = filtered.filter(book => book.title.toLowerCase().includes(search.toLowerCase()));
    }

    setFilteredBooks(filtered);
  }, [search, selectedCategory, books]);

  const getCategoryName = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.name : "Không có danh mục";
  };

  const deleteBook = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa sách này?")) {
      axios.delete(`http://localhost:3000/api/books/${id}`)
        .then(() => {
          setBooks(books.filter(book => book.id !== id));
          toast.success("Xóa sách thành công!", { position: "top-right" });
        })
        .catch(error => {
          console.error("Lỗi khi xóa sách:", error);
          toast.error("Lỗi khi xóa sách!", { position: "top-right" });
        });
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Quản lý Sách</h2>
      <div className="mb-4">
        <Link to="/admin/books/add" className="bg-blue-500 text-white px-4 py-2 rounded">Thêm sách mới</Link>
      </div>

      <div className="mb-4">
        <p><strong>Tổng số sách:</strong> {filteredBooks.length}</p>
      </div>

      <div className="mb-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm kiếm theo tên sách"
          className="p-2 border rounded w-64"
        />
      </div>

      <div className="mb-4">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="">Tất cả danh mục</option>
          {categories.map(category => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>
      </div>

      <table className="w-full border mt-4">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Tiêu đề</th>
            <th className="p-2 border">Tác giả</th>
            <th className="p-2 border">Giá</th>
            <th className="p-2 border">Tồn kho</th>
            <th className="p-2 border">Đã bán</th>
            <th className="p-2 border">Còn lại</th>
            <th className="p-2 border">Danh mục</th>
            <th className="p-2 border">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {filteredBooks.map((book) => (
            <tr key={book.id} className="text-center">
              <td className="p-2 border">{book.id}</td>
              <td className="p-2 border">{book.title}</td>
              <td className="p-2 border">{book.author}</td>
              <td className="p-2 border">{book.price} đ</td>
              <td className="p-2 border">{book.stock}</td>
              <td className="p-2 border">{soldCounts[book.id] || 0}</td>
              <td className="p-2 border">{book.stock - (soldCounts[book.id] || 0)}</td>
              <td className="p-2 border">{getCategoryName(book.category_id)}</td>
              <td className="p-2 border">
                <Link to={`/admin/books/edit/${book.id}`} className="text-blue-500 mr-2">Sửa</Link>
                <button onClick={() => deleteBook(book.id)} className="text-red-500">Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookAdmin;
