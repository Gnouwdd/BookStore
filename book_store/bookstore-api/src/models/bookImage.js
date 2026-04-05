const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbConnection"); // Đúng đường dẫn kết nối DB
const Book = require("./book"); // Import model Book để tạo quan hệ

const BookImage = sequelize.define("BookImage", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  book_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Book, // Liên kết với model Book
      key: "id",
    },
    onDelete: "CASCADE",
  },
  image_url: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: "book_images",
  timestamps: false, // Vì đã có created_at
});

Book.hasMany(BookImage, { foreignKey: "book_id", as: "images" });
BookImage.belongsTo(Book, { foreignKey: "book_id" });

module.exports = BookImage;
