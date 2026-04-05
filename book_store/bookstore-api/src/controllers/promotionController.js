const Promotion = require("../models/promotion");
const PromotionDetail = require("../models/promotionDetail");
const PromotionImage = require("../models/PromotionImage");


exports.createPromotion = async (req, res) => {
    try {
        console.log("FILES:", req.files);
        console.log("BODY:", req.body);

        const { name, description, start_date, end_date, details } = req.body;

        const promotion = await Promotion.create({ name, description, start_date, end_date });

        if (req.files && req.files.length > 0) {
            const images = req.files.map((file) => ({
                promotion_id: promotion.id,
                image_url: `/uploads/${file.filename}`,
            }));
            await PromotionImage.bulkCreate(images);
        }

        return res.status(201).json({ message: "Tạo khuyến mãi thành công!", promotion });
    } catch (error) {
        console.error("LỖI CHI TIẾT:", error);
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};


// Lấy tất cả chương trình khuyến mãi + chi tiết + ảnh
exports.getAllPromotions = async (req, res) => {
  try {
    const promotions = await Promotion.findAll({
      include: [PromotionDetail, PromotionImage],
    });

    return res.status(200).json(promotions);
  } catch (error) {
    console.error("Lỗi khi lấy danh sách khuyến mãi:", error);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

// Lấy chương trình khuyến mãi theo ID + chi tiết + ảnh
exports.getPromotionById = async (req, res) => {
    try {
      const { id } = req.params;
  
      const promotion = await Promotion.findByPk(id, {
        include: [PromotionDetail, PromotionImage],
      });
  
      if (!promotion) {
        return res.status(404).json({ message: "Không tìm thấy chương trình khuyến mãi" });
      }
  
      return res.status(200).json(promotion);
    } catch (error) {
      console.error("Lỗi khi lấy chương trình khuyến mãi theo ID:", error);
      res.status(500).json({ message: "Lỗi server", error: error.message });
    }
  };
  
// Cập nhật chương trình khuyến mãi
exports.updatePromotion = async (req, res) => {
  try {
      const { id } = req.params;
      let { name, description, start_date, end_date, details } = req.body;

      const promotion = await Promotion.findByPk(id);
      if (!promotion) {
          return res.status(404).json({ message: "Không tìm thấy chương trình khuyến mãi!" });
      }

      // Parse `details` nếu cần
      if (typeof details === "string") {
          try {
              details = JSON.parse(details);
          } catch (error) {
              return res.status(400).json({ message: "Chi tiết khuyến mãi không hợp lệ!" });
          }
      }

      // Cập nhật thông tin khuyến mãi
      await promotion.update({ name, description, start_date, end_date });

      // Cập nhật hoặc thêm mới chi tiết khuyến mãi
      if (details && Array.isArray(details)) {
          for (const detail of details) {
              if (detail.id) {
                  await PromotionDetail.update(
                      { discount: detail.discount, min_quantity: detail.min_quantity || 1 },
                      { where: { id: detail.id, promotion_id: id } }
                  );
              } else {
                  await PromotionDetail.create({
                      promotion_id: id,
                      book_id: detail.book_id,
                      discount: detail.discount,
                      min_quantity: detail.min_quantity || 1,
                  });
              }
          }
      }

      // Xử lý ảnh khuyến mãi
      console.log("FILES:", req.files);

      if (req.files && req.files.length > 0) {  // Không cần `req.files.images`, multer trả về mảng file
          console.log("FILES UPLOADED:", req.files);

          // Xóa ảnh cũ
          await PromotionImage.destroy({ where: { promotion_id: id } });

          // Thêm ảnh mới
          const imageRecords = req.files.map((file) => ({
              promotion_id: id,
              image_url: `/uploads/${file.filename}`,
          }));

          console.log("IMAGES TO INSERT:", imageRecords);
          await PromotionImage.bulkCreate(imageRecords);
      }

      return res.status(200).json({ message: "Cập nhật thành công!", promotion });
  } catch (error) {
      console.error("Lỗi khi cập nhật khuyến mãi:", error);
      res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};


// Xóa chương trình khuyến mãi
exports.deletePromotion = async (req, res) => {
  try {
    const { id } = req.params;

    const promotion = await Promotion.findByPk(id);
    if (!promotion) {
      return res.status(404).json({ message: "Không tìm thấy chương trình khuyến mãi!" });
    }

    await promotion.destroy();
    return res.status(200).json({ message: "Xóa chương trình khuyến mãi thành công!" });
  } catch (error) {
    console.error("Lỗi khi xóa khuyến mãi:", error);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};
