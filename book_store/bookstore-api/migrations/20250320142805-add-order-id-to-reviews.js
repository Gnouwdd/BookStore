"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Thêm cột order_id mà không có khóa ngoại trước
    await queryInterface.addColumn("reviews", "order_id", {
      type: Sequelize.INTEGER,
      allowNull: true, // Cho phép null tạm thời để tránh lỗi
    });

    // Cập nhật dữ liệu nếu cần (chỉnh sửa thủ công trong DB hoặc bằng script)

    // Sau đó mới thêm ràng buộc khóa ngoại
    await queryInterface.changeColumn("reviews", "order_id", {
      type: Sequelize.INTEGER,
      allowNull: false, // Bắt buộc có giá trị sau khi cập nhật
      references: {
        model: "orders",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn("reviews", "order_id");
  }
};
