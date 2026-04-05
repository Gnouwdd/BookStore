"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn("orders", "payment_method", {
      type: Sequelize.STRING,
      allowNull: true, // Cho phép null để không làm ảnh hưởng dữ liệu cũ
    });
  },

  down: async (queryInterface) => {
    await queryInterface.removeColumn("orders", "payment_method");
  },
};
