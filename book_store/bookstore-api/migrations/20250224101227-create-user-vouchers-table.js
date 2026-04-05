'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable(
      'user_vouchers',
      {
        id: {
          type: Sequelize.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        user_id: {
          type: Sequelize.INTEGER,
          references: {
            model: 'users',
            key: 'id',
          },
          onDelete: 'CASCADE',
          allowNull: false,
        },
        voucher_id: {
          type: Sequelize.INTEGER,
          references: {
            model: 'vouchers',
            key: 'id',
          },
          onDelete: 'CASCADE',
          allowNull: false,
        },
        used: {
          type: Sequelize.BOOLEAN,
          defaultValue: false,
          allowNull: false,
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

    await queryInterface.addConstraint('user_vouchers', {
      fields: ['user_id', 'voucher_id'],
      type: 'unique',
      name: 'unique_user_voucher',
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('user_vouchers');
  },
};
