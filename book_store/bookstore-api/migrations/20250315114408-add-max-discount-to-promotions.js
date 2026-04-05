module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.addColumn("Vouchers", "max_discount", {
      type: Sequelize.FLOAT,
      allowNull: false,
      defaultValue: 0, // Mặc định không giới hạn giảm giá
    });
  },
  down: async (queryInterface, Sequelize) => {
    return queryInterface.removeColumn("Vouchers", "max_discount");
  },
};
