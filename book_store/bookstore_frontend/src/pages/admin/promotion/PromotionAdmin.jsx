import React, { useState } from 'react';
import axios from 'axios';

const AddPromotion = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [image, setImage] = useState(null);

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Tạo đối tượng FormData để gửi dữ liệu và ảnh
    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('start_date', startDate);
    formData.append('end_date', endDate);
    if (image) {
      formData.append('image', image);
    }

    try {
      const response = await axios.post('http://localhost:3000/api/promotions', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log('Khuyến mãi đã được thêm:', response.data);
    } catch (error) {
      console.error('Lỗi khi tạo khuyến mãi:', error);
    }
  };

  return (
    <div>
      <h2>Thêm chương trình khuyến mãi</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Tên chương trình:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Mô tả:</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Ngày bắt đầu:</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Ngày kết thúc:</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Ảnh khuyến mãi:</label>
          <input
            type="file"
            onChange={handleImageChange}
            accept="image/*"
            required
          />
        </div>
        <button type="submit">Thêm khuyến mãi</button>
      </form>
    </div>
  );
};

export default AddPromotion;
