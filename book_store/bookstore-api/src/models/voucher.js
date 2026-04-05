const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbConnection");

const Voucher = sequelize.define("Voucher", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    code: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    discount: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    start_date: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    end_date: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    min_order_value: {
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 0
    },
    max_discount: {
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 0
    }
}, {
    tableName: "vouchers",
    timestamps: false  // ✅ Tắt timestamps
});

module.exports = Voucher;
