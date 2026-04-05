"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Xóa cột gift_book_id
    await queryInterface.removeColumn("promotion_details", "gift_book_id");

    // Đổi tên cột discount thành discount_percent và cập nhật kiểu dữ liệu
    await queryInterface.changeColumn("promotion_details", "discount", {
      type: Sequelize.FLOAT,
      allowNull: false,
    });
  },

  down: async (queryInterface, Sequelize) => {
    // Khôi phục lại cột gift_book_id nếu cần rollback
    await queryInterface.addColumn("promotion_details", "gift_book_id", {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: "books",
        key: "id",
      },
      onDelete: "SET NULL",
    });

    // Đổi lại discount về kiểu cũ
    await queryInterface.changeColumn("promotion_details", "discount", {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
    });
  },
};
