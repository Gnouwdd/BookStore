import React from 'react';

const PromotionImageUpload = ({ images, setImages }) => {
  const handleImageChange = (e) => {
    const newImages = Array.from(e.target.files);
    setImages((prevImages) => [...prevImages, ...newImages]);
  };

  const handleRemoveImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  return (
    <div>
      <label>Ảnh khuyến mãi:</label>
      <input type="file" multiple onChange={handleImageChange} />
      <div>
        {images.map((image, index) => (
          <div key={index}>
            <span>{image.name}</span>
            <button type="button" onClick={() => handleRemoveImage(index)}>
              Xóa
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PromotionImageUpload;
