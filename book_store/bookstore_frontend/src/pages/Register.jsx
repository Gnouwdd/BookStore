import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Sử dụng useNavigate thay cho useHistory
import { toast, ToastContainer } from 'react-toastify';  // Đảm bảo nhập đúng toast từ react-toastify
import 'react-toastify/dist/ReactToastify.css';  // Import CSS của react-toastify

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'customer',  // Mặc định là khách hàng
    phone: ''
  });

  const [error, setError] = useState(null);
  const navigate = useNavigate(); // Tạo đối tượng navigate

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/api/users', formData);
      console.log('Đăng ký thành công:', response.data);
      // Hiển thị thông báo thành công
      toast.success('Đăng ký thành công!', {
        position: toast.POSITION.TOP_RIGHT,  // Đảm bảo sử dụng đúng toast.POSITION.TOP_RIGHT
        autoClose: 3000
      });
      // Chuyển hướng đến trang đăng nhập sau khi đăng ký thành công
      navigate('/');
    } catch (err) {
      setError('Đã có lỗi xảy ra. Vui lòng thử lại.');
      console.error('Lỗi đăng ký:', err);
      // Hiển thị thông báo lỗi
      toast.error('Đăng ký thất bại! Vui lòng thử lại.', {
        position: toast.POSITION.TOP_RIGHT,  // Đảm bảo sử dụng đúng toast.POSITION.TOP_RIGHT
        autoClose: 3000
      });
    }
  };

  return (
    <div className="register-container">
      <h2>Đăng ký</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Tên:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Mật khẩu:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Số điện thoại:</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Đăng ký</button>
      </form>
      {error && <p className="error">{error}</p>}
      {/* Toast container để hiển thị thông báo */}
      <ToastContainer />
    </div>
  );
};

export default Register;
