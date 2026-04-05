import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddBook = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category_id: "",
    price: "",
    stock: "",
    description: "",
    cover_image: null,
    images: [],
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/categories");
        if (!response.ok) throw new Error("Lỗi khi lấy danh mục!");
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error("Lỗi:", error);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData({
      ...formData,
      [name]: name === "cover_image" ? files[0] : [...files],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (key === "images") {
        formData.images.forEach((file) => data.append("images", file));
      } else {
        data.append(key, formData[key]);
      }
    });

    try {
      const response = await fetch("http://localhost:3000/api/books", {
        method: "POST",
        body: data,
      });

      if (!response.ok) throw new Error("Lỗi khi thêm sách!");

      toast.success("🎉 Thêm sách thành công!", { position: "top-right", autoClose: 3000 });

      setTimeout(() => navigate("/admin/books"), 3000);
    } catch (error) {
      console.error("Lỗi:", error);
      toast.error("❌ Có lỗi xảy ra khi thêm sách!");
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-8 p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Thêm Sách Mới</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="title" placeholder="Tên sách" value={formData.title} onChange={handleChange} className="input-field" required />
        <input type="text" name="author" placeholder="Tác giả" value={formData.author} onChange={handleChange} className="input-field" required />

        <select name="category_id" value={formData.category_id} onChange={handleChange} className="input-field" required>
          <option value="">Chọn danh mục</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>

        <input type="number" name="price" placeholder="Giá sách" value={formData.price} onChange={handleChange} className="input-field" required />
        <input type="number" name="stock" placeholder="Số lượng" value={formData.stock} onChange={handleChange} className="input-field" required />
        <textarea name="description" placeholder="Mô tả sách" value={formData.description} onChange={handleChange} className="input-field" required />

        <label className="block">Ảnh bìa:</label>
        <input type="file" name="cover_image" onChange={handleFileChange} className="file-input" accept="image/*" required />

        <label className="block">Ảnh phụ:</label>
        <input type="file" name="images" onChange={handleFileChange} className="file-input" accept="image/*" multiple />

        <button type="submit" className="btn-primary">Thêm Sách</button>
      </form>
    </div>
  );
};

export default AddBook;
