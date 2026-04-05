const Category = require("../models/category"); // Import model Category

// API thêm category mới
exports.createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Kiểm tra dữ liệu đầu vào
    if (!name) {
      return res.status(400).json({ error: "Tên danh mục là bắt buộc" });
    }

    // Kiểm tra trùng lặp
    const existingCategory = await Category.findOne({ where: { name } });
    if (existingCategory) {
      return res.status(409).json({ error: "Danh mục đã tồn tại" });
    }

    // Tạo category mới
    const category = await Category.create({ name, description });

    return res.status(201).json({ message: "Thêm danh mục thành công", category });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// API cập nhật danh mục
exports.updateCategory = async (req, res) => {
    const { id } = req.params;
    const { name, description } = req.body;

    try {
        // Tìm danh mục theo ID
        const category = await Category.findByPk(id);
        if (!category) {
            return res.status(404).json({ error: "Không tìm thấy danh mục" });
        }

        // Kiểm tra trùng lặp tên danh mục
        if (name) {
            const existingCategory = await Category.findOne({ where: { name } });
            if (existingCategory && existingCategory.id !== Number(id)) {
                return res.status(409).json({ error: "Tên danh mục đã tồn tại" });
            }
        }

        // Cập nhật danh mục
        await category.update({ name, description });

        return res.status(200).json({ message: "Cập nhật danh mục thành công", category });

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

// API lấy danh sách categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();
    return res.status(200).json(categories);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
//Xóa
exports.deleteCategory = async (req, res) => {
    const { id } = req.params;
  
    try {
      // Tìm category theo ID
      const category = await Category.findByPk(id);
  
      if (!category) {
        return res.status(404).json({ error: "Không tìm thấy danh mục" });
      }
  
      // Nếu danh mục có sản phẩm liên kết, cần xóa hoặc cập nhật trước (tùy vào thiết kế DB)
      // Ví dụ: Nếu có bảng Products liên kết với Category, có thể cần xóa hoặc cập nhật trước
      // await Product.destroy({ where: { category_id: id } });
  
      // Xóa danh mục trong bảng categories
      await Category.destroy({ where: { id } });
  
      return res.status(200).json({ message: "Xóa danh mục thành công" });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  };
  

