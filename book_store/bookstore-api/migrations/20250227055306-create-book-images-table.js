'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable(
      'book_images',
      {
        id: { 
          type: Sequelize.INTEGER, 
          autoIncrement: true, 
          primaryKey: true 
        },
        book_id: { 
          type: Sequelize.INTEGER, 
          allowNull: false, // Đảm bảo ảnh luôn liên kết với một sách
          references: { model: 'books', key: 'id' }, 
          onDelete: 'CASCADE' 
        },
        image_url: { 
          type: Sequelize.STRING, 
          allowNull: false 
        },
        is_primary: { 
          type: Sequelize.BOOLEAN, 
          allowNull: false, 
          defaultValue: false // Thêm cột để xác định ảnh chính của sách
        },
        created_at: { 
          type: Sequelize.DATE, 
          allowNull: false, 
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') 
        },
        updated_at: { 
          type: Sequelize.DATE, 
          allowNull: false, 
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP') 
        },
      },
      {
        charset: 'utf8mb4',
        collate: 'utf8mb4_unicode_ci',
      }
    );

  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('book_images');
  },
};
