"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Đổi tên cột type thành description
    await queryInterface.renameColumn("promotions", "type", "description");

    // Cập nhật kiểu dữ liệu cho cột description (nếu cần)
    await queryInterface.changeColumn("promotions", "description", {
      type: Sequelize.TEXT,
      allowNull: true,
    });
  },

  down: async (queryInterface, Sequelize) => {
    // Đổi lại tên cột về type nếu rollback
    await queryInterface.renameColumn("promotions", "description", "type");

    // Đổi lại kiểu dữ liệu nếu cần
    await queryInterface.changeColumn("promotions", "type", {
      type: Sequelize.STRING,
      allowNull: false,
    });
  },
};
