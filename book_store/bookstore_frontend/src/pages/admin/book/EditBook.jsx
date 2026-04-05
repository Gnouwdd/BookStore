import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../../assets/styles/EditBook.css";

const EditBook = () => {
  const navigate = useNavigate();
  const { id } = useParams();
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

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/books/${id}`);
        if (!response.ok) throw new Error("Lỗi khi lấy sách!");
        const data = await response.json();

        setFormData({
          ...data,
          cover_image: data.cover_image ? `http://localhost:3000${data.cover_image}` : null,
          images: data.images ? data.images.map(img => `http://localhost:3000${img.image_url}`) : [],
        });
      } catch (error) {
        console.error("Lỗi:", error);
      }
    };
    fetchBook();
  }, [id]);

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
      if (key === "images" && Array.isArray(formData.images)) {
        formData.images.forEach((file) => data.append("images", file));
      } else {
        data.append(key, formData[key]);
      }
    });

    try {
      const response = await fetch(`http://localhost:3000/api/books/${id}`, {
        method: "PUT",
        body: data,
      });

      if (!response.ok) throw new Error("Lỗi khi cập nhật sách!");

      toast.success("🎉 Cập nhật sách thành công!", { position: "top-right", autoClose: 3000 });

      setTimeout(() => navigate("/admin/books"), 3000);
    } catch (error) {
      console.error("Lỗi:", error);
      toast.error("❌ Có lỗi xảy ra khi cập nhật sách!");
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">Chỉnh sửa thông tin sách</h2>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block font-semibold">Tên sách</label>
          <input type="text" name="title" value={formData.title} onChange={handleChange} className="input-field" required />
        </div>

        <div>
          <label className="block font-semibold">Tác giả</label>
          <input type="text" name="author" value={formData.author} onChange={handleChange} className="input-field" required />
        </div>

        <div>
          <label className="block font-semibold">Danh mục</label>
          <select name="category_id" value={formData.category_id} onChange={handleChange} className="input-field" required>
            <option value="">Chọn danh mục</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold">Giá</label>
            <input type="number" name="price" value={formData.price} onChange={handleChange} className="input-field" required />
          </div>
          <div>
            <label className="block font-semibold">Số lượng</label>
            <input type="number" name="stock" value={formData.stock} onChange={handleChange} className="input-field" required />
          </div>
        </div>

        <div>
          <label className="block font-semibold">Mô tả</label>
          <textarea name="description" value={formData.description} onChange={handleChange} className="input-field" required />
        </div>

        <div>
          <label className="block font-semibold">Ảnh bìa hiện tại:</label>
          {formData.cover_image && <img src={formData.cover_image} alt="Cover" className="w-32 h-32 object-cover mt-2 rounded shadow" style={{ maxWidth: '100px', maxHeight: '100px', objectFit: 'cover' }} />}
          <input type="file" name="cover_image" onChange={handleFileChange} className="file-input mt-2" accept="image/*" />
        </div>

        <div>
          <label className="block font-semibold">Ảnh phụ hiện tại:</label>
          <div className="flex gap-2 mt-2">
            {formData.images &&
              formData.images.map((img, index) => (
                <img key={index} src={img} alt={`Ảnh phụ ${index}`} className="w-16 h-16 object-cover rounded shadow" style={{ maxWidth: '60px', maxHeight: '60px', objectFit: 'cover' }} />
              ))}
          </div>
          <input type="file" name="images" onChange={handleFileChange} className="file-input mt-2" accept="image/*" multiple />
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg text-lg font-semibold hover:bg-blue-700 transition">
          Cập Nhật Sách
        </button>
      </form>
    </div>
  );
};

export default EditBook;
