'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable(
      'promotion_details',
      {
        id: { 
          type: Sequelize.INTEGER, 
          autoIncrement: true, 
          primaryKey: true 
        },
        promotion_id: { 
          type: Sequelize.INTEGER, 
          allowNull: false,
          references: { model: 'promotions', key: 'id' }, 
          onDelete: 'CASCADE' 
        },
        book_id: { 
          type: Sequelize.INTEGER, 
          allowNull: false,
          references: { model: 'books', key: 'id' }, 
          onDelete: 'CASCADE' 
        },
        discount: { 
          type: Sequelize.DECIMAL(5,2), 
          allowNull: true, 
          validate: { min: 0, max: 100 } 
        },
        gift_book_id: { 
          type: Sequelize.INTEGER, 
          allowNull: true,
          references: { model: 'books', key: 'id' }, 
          onDelete: 'CASCADE' 
        },
        min_quantity: { 
          type: Sequelize.INTEGER, 
          allowNull: false, 
          defaultValue: 1, 
          validate: { min: 1 }
        },
        created_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
        },
        updated_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'),
        },
      },
      {
        charset: 'utf8mb4',
        collate: 'utf8mb4_unicode_ci',
      }
    );

    // Đảm bảo không có bản ghi trùng lặp (một sách không thể có nhiều giảm giá khác nhau từ cùng một chương trình khuyến mãi)
    await queryInterface.addConstraint('promotion_details', {
      fields: ['promotion_id', 'book_id'],
      type: 'unique',
      name: 'unique_promotion_book',
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('promotion_details');
  },
};
