import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../../assets/styles/UserAdmin.css";

const API_USERS = "http://localhost:3000/api/users"; // API danh sách người dùng
const API_CUSTOMERS = "http://localhost:3000/api/customers"; // API lấy thông tin khách hàng

const UserAdmin = () => {
  const [users, setUsers] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    phone: "",
    password: "",
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(API_USERS);
      const usersWithPhones = await Promise.all(
        res.data.map(async (user) => {
          const phone = await fetchCustomerPhone(user.id);
          return { ...user, phone };
        })
      );
      setUsers(usersWithPhones);
    } catch (error) {
      toast.error("Không thể tải danh sách người dùng! ❌");
    }
  };

  const fetchCustomerPhone = async (userId) => {
    try {
      const res = await axios.get(`${API_CUSTOMERS}/${userId}`);
      return res.data.customer.phone;
    } catch (error) {
      return "Chưa có số";
    }
  };

  const openAddForm = () => {
    setEditingUser(null);
    setFormData({ name: "", email: "", role: "", phone: "", password: "" });
    setIsFormOpen(true);
  };

  const openEditForm = (user) => {
    setEditingUser(user.id);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone || "",
      password: "",
    });
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    // Kiểm tra số điện thoại có đúng 10 số
    if (!/^\d{10}$/.test(formData.phone)) {
      toast.error("Số điện thoại phải có đúng 10 chữ số! ❌");
      return;
    }
  
    // Kiểm tra mật khẩu nếu đang thêm mới
    let requestData = {
      name: formData.name,
      email: formData.email,
      role: formData.role,
      phone: formData.phone,
    };
  
    // Cập nhật mật khẩu nếu có giá trị mới từ form (và không phải đang chỉnh sửa người dùng)
    if (formData.password) {
      const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
      if (!passwordRegex.test(formData.password)) {
        toast.error("Mật khẩu phải có ít nhất 8 ký tự, chứa ít nhất 1 chữ hoa và 1 số! ❌");
        return;
      }
      requestData.password = formData.password; // Thêm mật khẩu vào requestData
    }
  
    try {
      if (editingUser) {
        // Cập nhật người dùng nếu đang chỉnh sửa
        const res = await axios.put(`${API_USERS}/${editingUser}`, requestData);
        setUsers(users.map((u) => (u.id === editingUser ? { ...u, ...requestData } : u)));
        toast.success("Cập nhật người dùng thành công! 🎉");
      } else {
        // Thêm mới người dùng nếu không phải chỉnh sửa
        const res = await axios.post(API_USERS, requestData);
        setUsers([...users, res.data.user]);
        toast.success("Thêm người dùng thành công! 🎉");
      }
  
      closeForm();
    } catch (error) {
      console.error("Error while saving user: ", error.response.data);
      toast.error("Lỗi khi lưu thông tin! ❌");
    }
  };
  
  const deleteUser = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa người dùng này?")) {
      try {
        await axios.delete(`${API_USERS}/${id}`);
        setUsers(users.filter((u) => u.id !== id));
        toast.success("Xóa người dùng thành công! 🗑️");
      } catch (error) {
        toast.error("Lỗi khi xóa người dùng! ❌");
      }
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Quản lý người dùng</h2>
      <button className="bg-green-500 text-white px-4 py-2 rounded mb-4" onClick={openAddForm}>
        + Thêm người dùng
      </button>

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">ID</th>
            <th className="border p-2">Tên</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Vai trò</th>
            <th className="border p-2">Số điện thoại</th>
            <th className="border p-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="text-center">
              <td className="border p-2">{user.id}</td>
              <td className="border p-2">{user.name}</td>
              <td className="border p-2">{user.email}</td>
              <td className="border p-2">{user.role}</td>
              <td className="border p-2">{user.phone}</td>
              <td className="border p-2">
                <button className="bg-yellow-500 text-white px-3 py-1 rounded mr-2" onClick={() => openEditForm(user)}>
                  Sửa
                </button>
                <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => deleteUser(user.id)}>
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {isFormOpen && (
        <div className="overlay">
          <div className="form-container">
            <button className="close-btn" onClick={closeForm}>✖</button>
            <h3 className="text-2xl font-bold text-center mb-4">{editingUser ? "Sửa thông tin" : "Thêm người dùng"}</h3>
            <form onSubmit={handleSubmit} className="grid gap-4">
              <input type="text" placeholder="Tên" name="name" value={formData.name} onChange={handleChange} className="input-field" required />
              <input type="email" placeholder="Email" name="email" value={formData.email} onChange={handleChange} className="input-field" required />
              <select name="role" value={formData.role} onChange={handleChange} className="input-field" required>
                <option value="" disabled>-- Chọn vai trò --</option>
                <option value="admin">Admin</option>
                <option value="customer">Khách hàng</option>
              </select>
              <input type="text" placeholder="Số điện thoại" name="phone" value={formData.phone} onChange={handleChange} className="input-field" required />
              <input type="password" placeholder="Mật khẩu" name="password" value={formData.password} onChange={handleChange} className="input-field" required={!editingUser} />
              <button type="submit" className="btn-primary">{editingUser ? "Cập nhật" : "Thêm mới"}</button>
            </form>
          </div>
        </div>
      )}

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default UserAdmin;
