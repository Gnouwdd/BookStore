const { DataTypes } = require("sequelize");
const db = require("../config/dbConnection");

const Promotion = db.define(
  "Promotion",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {  // Thay đổi từ type → description
      type: DataTypes.TEXT,
      allowNull: true,
    },
    start_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    end_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    tableName: "promotions",
    timestamps: true,
    underscored: true,
  }
);

module.exports = Promotion;
