const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Product = sequelize.define("Product", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    name: {
        type: DataTypes.STRING,
        allowNull: false
    },

    description: {
        type: DataTypes.TEXT
    },

    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },

    gender: {
        type: DataTypes.ENUM("men", "women"),
        allowNull: false
    },

    category: {
        type: DataTypes.STRING,
        allowNull: false
    },

    subcategory: {
        type: DataTypes.STRING,
        allowNull: false
    },

    color: {
        type: DataTypes.STRING
    },

    size: {
        type: DataTypes.JSON
    },

    fit: {
        type: DataTypes.STRING
    },

    image: {
        type: DataTypes.STRING
    },

    images: {
        type: DataTypes.JSON,
        allowNull: true
    },

    isNew: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },

    stock: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
});

module.exports = Product;