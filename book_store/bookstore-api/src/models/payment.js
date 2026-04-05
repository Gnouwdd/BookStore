const { DataTypes } = require("sequelize");
const db = require("../config/dbConnection");

const Payment = db.define(
  "Payment",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    order_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "orders",
        key: "id",
      },
      onDelete: "CASCADE",
    },
    payment_method: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("Pending", "Paid", "Failed"),
      allowNull: false,
      defaultValue: "Pending",
    },
    transaction_id: {
      type: DataTypes.STRING,
      allowNull: true, // Có thể để trống nếu chưa có mã giao dịch
      unique: true,
    },
  },
  {
    tableName: "payments",
    timestamps: true,
    underscored: true,
  }
);

module.exports = Payment;
