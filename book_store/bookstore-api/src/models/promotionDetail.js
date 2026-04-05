const { DataTypes } = require("sequelize");
const db = require("../config/dbConnection");
const Promotion = require("./promotion");
const Book = require("./book");

const PromotionDetail = db.define(
  "PromotionDetail",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    promotion_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Promotion,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    book_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Book,
        key: "id",
      },
      onDelete: "CASCADE",
    },
    discount: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: 0,
        max: 100,
      },
    },
    min_quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
  },
  {
    tableName: "promotion_details",
    timestamps: true,
    underscored: true,
  }
);

Promotion.hasMany(PromotionDetail, { foreignKey: "promotion_id", onDelete: "CASCADE" });
Book.hasMany(PromotionDetail, { foreignKey: "book_id", onDelete: "CASCADE" });

PromotionDetail.belongsTo(Promotion, { foreignKey: "promotion_id" });
PromotionDetail.belongsTo(Book, { foreignKey: "book_id" });

module.exports = PromotionDetail;
