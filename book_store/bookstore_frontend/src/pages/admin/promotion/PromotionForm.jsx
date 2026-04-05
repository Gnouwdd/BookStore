import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import PromotionImageUpload from './PromotionImageUpload';

const PromotionForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    start_date: '',
    end_date: '',
  });
  const [images, setImages] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const navigate = useNavigate();  // Thay thế useHistory bằng useNavigate
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      setIsEdit(true);
      const fetchPromotion = async () => {
        try {
          const response = await axios.get(`http://localhost:3000/api/promotions/${id}`);
          const promotion = response.data;
          setFormData({
            name: promotion.name,
            description: promotion.description,
            start_date: promotion.start_date,
            end_date: promotion.end_date,
          });
          setImages(promotion.images || []);
        } catch (error) {
          console.error('Lỗi khi lấy dữ liệu khuyến mãi:', error);
        }
      };
      fetchPromotion();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = new FormData();
      for (let key in formData) {
        payload.append(key, formData[key]);
      }

      if (images.length > 0) {
        images.forEach((image) => {
          payload.append('images', image);
        });
      }

      // Nếu là chế độ chỉnh sửa
      if (isEdit) {
        await axios.put(`http://localhost:3000/api/promotions/${id}`, payload);
        navigate(`/promotion/${id}`);  // Sử dụng navigate thay vì history.push
      } else {
        await axios.post('http://localhost:3000/api/promotions', payload);
        navigate('/promotions');  // Điều hướng về danh sách khuyến mãi
      }
    } catch (error) {
      console.error('Lỗi khi gửi dữ liệu khuyến mãi:', error);
    }
  };

  return (
    <div>
      <h1>{isEdit ? 'Cập nhật khuyến mãi' : 'Tạo khuyến mãi mới'}</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Tên chương trình:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Mô tả:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Ngày bắt đầu:</label>
          <input
            type="date"
            name="start_date"
            value={formData.start_date}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Ngày kết thúc:</label>
          <input
            type="date"
            name="end_date"
            value={formData.end_date}
            onChange={handleChange}
            required
          />
        </div>
        <PromotionImageUpload images={images} setImages={setImages} />
        <button type="submit">{isEdit ? 'Cập nhật' : 'Tạo mới'}</button>
      </form>
    </div>
  );
};

export default PromotionForm;
