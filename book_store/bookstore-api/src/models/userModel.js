const { DataTypes } = require('sequelize');
const sequelize = require('../config/dbConnection');  // Đảm bảo đúng đường dẫn tới file dbConnection.js

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(255),
    unique: true,
    allowNull: false,
  },
  password_hash: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM('admin', 'customer', 'staff'),
    defaultValue: 'customer',
    allowNull: false,
  },
  
}, {
  tableName: 'users',
  timestamps: false // Bảng đã có trường created_at, không cần tạo thêm timestamp tự động
});

module.exports = User;
