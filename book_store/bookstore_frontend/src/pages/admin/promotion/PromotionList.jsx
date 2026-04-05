import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const PromotionList = () => {
  const [promotions, setPromotions] = useState([]);

  useEffect(() => {
    const fetchPromotions = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/promotions');
        setPromotions(response.data);
      } catch (error) {
        console.error('Lỗi khi tải danh sách khuyến mãi:', error);
      }
    };

    fetchPromotions();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/promotions/${id}`);
      setPromotions(promotions.filter((promotion) => promotion.id !== id));
    } catch (error) {
      console.error('Lỗi khi xóa khuyến mãi:', error);
    }
  };

  return (
    <div>
      <h1>Danh sách chương trình khuyến mãi</h1>
      <Link to="/promotion/create">
        <button>Tạo khuyến mãi mới</button>
      </Link>
      <ul>
        {promotions.map((promotion) => (
          <li key={promotion.id}>
            <h3>{promotion.name}</h3>
            <p>{promotion.description}</p>
            <button onClick={() => handleDelete(promotion.id)}>Xóa</button>
            <Link to={`/promotion/${promotion.id}`}>Chi tiết</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PromotionList;
