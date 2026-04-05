const { DataTypes } = require("sequelize");
const db = require("../config/dbConnection");
const Promotion = require("./promotion");

const PromotionImage = db.define(
  "PromotionImage",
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
    image_url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "promotion_images",
    timestamps: true,
    underscored: true,
  }
);

Promotion.hasMany(PromotionImage, { foreignKey: "promotion_id", onDelete: "CASCADE" });
PromotionImage.belongsTo(Promotion, { foreignKey: "promotion_id" });

module.exports = PromotionImage;
