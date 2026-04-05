import { Outlet } from "react-router-dom";
import AdminNavbar from "../pages/admin/AdminNavbar";

const AdminLayout = () => {
  return (
    <div className="admin-layout">
      <AdminNavbar />
      <div className="admin-content p-4">
        <Outlet /> {/* Hiển thị trang con */}
      </div>
    </div>
  );
};

export default AdminLayout;
