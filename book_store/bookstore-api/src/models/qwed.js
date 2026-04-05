// const { DataTypes } = require("sequelize");
// const db = require("../config/dbConnection");

// const Cart = db.define(
//   "Cart",
//   {
//     id: {
//         type: DataTypes.INTEGER,
//         autoIncrement: true,
//         primaryKey: true,
//         allowNull: false,
//       },
//       user_id: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//       },
//     },
//     {
//       tableName: "Carts",
//       timestamps: true,
//       underscored: true,
//     }

//     Cart.associate = (models) => {
//         Cart.belongsTo(models.User, { foreignKey: "user_id", as: "user" });
//         Cart.hasMany(models.CartItem, { foreignKey: "cart_id", as: "items" });
//       };
// );

// module.exports = Cart;
