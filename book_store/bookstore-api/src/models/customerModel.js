const { DataTypes } = require("sequelize");
const db = require("../config/dbConnection");
const User = require("./userModel"); // Import model User

const Customer = db.define(
  "Customer",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true, // Đảm bảo user_id không bị trùng
      references: {
        model: User, // Khóa ngoại tham chiếu đến bảng users
        key: "id",
      },
    },
    phone: {
      type: DataTypes.STRING(20),
      unique: true,
      allowNull: true,
    },
  },
  {
    tableName: "customers",
    timestamps: false,
  }
);

// 💡 Khai báo quan hệ với User
Customer.belongsTo(User, { foreignKey: "user_id" });
User.hasOne(Customer, { foreignKey: "user_id" });

module.exports = Customer;
