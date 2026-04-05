import React, { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_URL = "http://localhost:3000/api/categories"; // Thay bằng API backend của bạn

const CategoryAdmin = () => {
  const [categories, setCategories] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryData, setCategoryData] = useState({ name: "", description: "" });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get(API_URL);
      setCategories(res.data);
    } catch (error) {
      console.error("Lỗi khi tải danh mục:", error);
      toast.error("Không thể tải danh mục! ❌");
    }
  };

  // Mở form thêm mới
  const openAddForm = () => {
    setEditingCategory(null);
    setCategoryData({ name: "", description: "" });
    setIsFormOpen(true);
  };

  // Mở form sửa
  const openEditForm = (category) => {
    setEditingCategory(category.id);
    setCategoryData({ name: category.name, description: category.description });
    setIsFormOpen(true);
  };

  // Đóng form
  const closeForm = () => {
    setIsFormOpen(false);
  };

  // Thêm hoặc cập nhật danh mục
  const handleSubmit = async () => {
    try {
      if (editingCategory) {
        const res = await axios.put(`${API_URL}/${editingCategory}`, categoryData);
        setCategories(categories.map((cat) => (cat.id === editingCategory ? res.data.category : cat)));
        toast.success("Cập nhật danh mục thành công! 🎉");
      } else {
        const res = await axios.post(API_URL, categoryData);
        setCategories([...categories, res.data.category]);
        toast.success("Thêm danh mục thành công! 🎉");
      }
      closeForm();
    } catch (error) {
      toast.error("Lỗi khi lưu danh mục! ❌");
    }
  };

  // Xóa danh mục
  const deleteCategory = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa danh mục này?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        setCategories(categories.filter((cat) => cat.id !== id));
        toast.success("Xóa danh mục thành công! 🗑️");
      } catch (error) {
        toast.error("Lỗi khi xóa danh mục! ❌");
      }
    }
  };

  return (
    <div className="category-admin">
      <h2>Quản lý danh mục</h2>
      <button className="add-button" onClick={openAddForm}>
        + Thêm danh mục
      </button>

      <table className="category-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên danh mục</th>
            <th>Mô tả</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <tr key={cat.id}>
              <td>{cat.id}</td>
              <td>{cat.name}</td>
              <td>{cat.description}</td>
              <td>
                <button className="edit-btn" onClick={() => openEditForm(cat)}>Sửa</button>
                <button className="delete-btn" onClick={() => deleteCategory(cat.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {isFormOpen && (
        <div className="overlay">
          <div className="form-container">
            <h3>{editingCategory ? "Sửa danh mục" : "Thêm danh mục"}</h3>
            <label>Tên danh mục:</label>
            <input
              type="text"
              value={categoryData.name}
              onChange={(e) => setCategoryData({ ...categoryData, name: e.target.value })}
            />
            <label>Mô tả:</label>
            <input
              type="text"
              value={categoryData.description}
              onChange={(e) => setCategoryData({ ...categoryData, description: e.target.value })}
            />
            <button className="save-btn" onClick={handleSubmit}>{editingCategory ? "Cập nhật" : "Thêm"}</button>
            <button className="cancel-btn" onClick={closeForm}>Hủy</button>
          </div>
        </div>
      )}

      <ToastContainer position="top-right" autoClose={3000} />

      <style>
        {`
          .category-admin {
            padding: 20px;
          }

          .add-button {
            padding: 10px 15px;
            margin-bottom: 15px;
            background-color: #28a745;
            color: white;
            border: none;
            cursor: pointer;
            border-radius: 5px;
          }

          .category-table {
            width: 100%;
            border-collapse: collapse;
          }

          .category-table th, .category-table td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: center;
          }

          .edit-btn, .delete-btn {
            padding: 5px 10px;
            margin: 5px;
            border: none;
            cursor: pointer;
          }

          .edit-btn {
            background-color: #ffc107;
            color: black;
          }

          .delete-btn {
            background-color: #dc3545;
            color: white;
          }

          .overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease-in-out;
          }

          .form-container {
            background: white;
            padding: 20px;
            border-radius: 10px;
            width: 300px;
            text-align: center;
            transform: scale(0.9);
            animation: scaleUp 0.3s ease-in-out forwards;
          }

          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes scaleUp {
            from { transform: scale(0.8); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }

          .save-btn {
            background-color: #007bff;
            color: white;
            padding: 8px 12px;
            margin: 5px;
            border: none;
            cursor: pointer;
          }

          .cancel-btn {
            background-color: #6c757d;
            color: white;
          }
        `}
      </style>
    </div>
  );
};

export default CategoryAdmin;
