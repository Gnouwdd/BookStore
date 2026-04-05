import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import BookList from "./BookList"; // Import BookList để hiển thị danh sách sách

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "customer") {
      alert("Bạn không có quyền truy cập!");
      navigate("/"); // Quay về trang login nếu không phải customer
    }
  }, [navigate]);

  return (
    <div>
      <BookList /> {/* Hiển thị danh sách sách */}
    </div>
  );
};

export default Home;
