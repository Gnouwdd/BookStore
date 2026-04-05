import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Admin = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      alert("Bạn không có quyền truy cập!");
      navigate("/"); // Quay về login nếu không phải admin
    }
  }, [navigate]);

  return <h1>Trang Admin - Chào mừng Admin</h1>;
};

export default Admin;
