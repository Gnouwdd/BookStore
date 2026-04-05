const { DataTypes } = require("sequelize");
const db = require("../config/dbConnection");

const Category = db.define(
  "Category",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "categories",
    timestamps: false, // Bỏ createdAt, updatedAt nếu không cần
  }
);

module.exports = Category;
