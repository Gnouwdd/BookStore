const { DataTypes } = require("sequelize");
const db = require("../config/dbConnection");

const CartItem = db.define(
  "CartItem",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    cart_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Carts",
        key: "id",
      },
      onDelete: "CASCADE",
    },
    book_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Books",
        key: "id",
      },
      onDelete: "CASCADE",
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
  },
  {
    tableName: "CartItems",
    timestamps: true,
    underscored: true,
  }
);

// Định nghĩa quan hệ giữa các model
CartItem.associate = (models) => {
  CartItem.belongsTo(models.Cart, { foreignKey: "cart_id", as: "cart" });
  CartItem.belongsTo(models.Book, { foreignKey: "book_id", as: "book" });
};

module.exports = CartItem;
