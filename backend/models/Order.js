const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Order = sequelize.define("Order", {

    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    totalAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },

    shippingAddress: {
        type: DataTypes.TEXT,
        allowNull: false
    },

    city: {
        type: DataTypes.STRING,
        allowNull: false
    },

    state: {
        type: DataTypes.STRING,
        allowNull: false
    },

    postalCode: {
        type: DataTypes.STRING,
        allowNull: false
    },

    phone: {
        type: DataTypes.STRING,
        allowNull: false
    },

    paymentMethod: {
        type: DataTypes.ENUM("COD", "ONLINE"),
        allowNull: false,
        defaultValue: "COD"
    },

    paymentStatus: {
        type: DataTypes.ENUM("PENDING", "PAID", "FAILED"),
        defaultValue: "PENDING"
    },

    orderStatus: {
        type: DataTypes.ENUM(
            "PLACED",
            "PROCESSING",
            "SHIPPED",
            "DELIVERED",
            "CANCELLED"
        ),
        defaultValue: "PLACED"
    }

});

module.exports = Order; 