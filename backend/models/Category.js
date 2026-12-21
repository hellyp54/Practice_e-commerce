const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Category = sequelize.define("Category", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },

    name: {
        type: DataTypes.STRING,
        allowNull: false
    },

    slug: {
        type: DataTypes.STRING,
        allowNull: false
    },

    gender: {
        type: DataTypes.ENUM("men", "women"),
        allowNull: false
    },

    image: {
        type: DataTypes.STRING,
        allowNull: true
    },

    subcategories: {
        type: DataTypes.JSON,
        allowNull: true
    }

}, {
    timestamps: true
});

module.exports = Category;