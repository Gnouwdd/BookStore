import { Link } from "react-router-dom";
import "/src/assets/styles/AdminNavbar.css";

const AdminNavbar = () => {
  const reloadAndNavigate = (url) => {
    window.location.href = url;  // Điều hướng đến URL mới và tải lại trang
  };

  return (
    <nav className="admin-navbar">
      <div className="logo">
        <Link to="/admin/dashboard" onClick={() => reloadAndNavigate("/admin/dashboard")}>📚 Admin Panel</Link>
      </div>
      <ul className="nav-links">
        <li><Link to="/admin/books" onClick={() => reloadAndNavigate("/admin/books")}>Quản lý Sách</Link></li>
        <li><Link to="/admin/categories" onClick={() => reloadAndNavigate("/admin/categories")}>Danh mục</Link></li>
        <li><Link to="/admin/orders" onClick={() => reloadAndNavigate("/admin/orders")}>Đơn hàng</Link></li>
        <li><Link to="/admin/users" onClick={() => reloadAndNavigate("/admin/users")}>Người dùng</Link></li>
        {/* <li><Link to="/admin/promotions" onClick={() => reloadAndNavigate("/admin/promotions")}>Khuyến mãi</Link></li>
        <li><Link to="/admin/vouchers" onClick={() => reloadAndNavigate("/admin/vouchers")}>Voucher</Link></li> */}
        <li><Link to="/logout" onClick={() => reloadAndNavigate("/logout")}>Đăng xuất</Link></li>
      </ul>
    </nav>
  );
};

export default AdminNavbar;
