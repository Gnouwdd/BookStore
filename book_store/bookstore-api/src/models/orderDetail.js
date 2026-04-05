const { DataTypes } = require("sequelize");
const db = require("../config/dbConnection");
const Order = require("./order");
const Book = require("./book");

const OrderDetail = db.define(
  "OrderDetail",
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
    book_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "books",
        key: "id",
      },
      onDelete: "CASCADE",
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
  },
  {
    tableName: "order_details",
    timestamps: false,
    underscored: true,
  }
);

Order.hasMany(OrderDetail, { foreignKey: "order_id", as: "orderDetails" });
OrderDetail.belongsTo(Order, { foreignKey: "order_id" });

module.exports = OrderDetail;
