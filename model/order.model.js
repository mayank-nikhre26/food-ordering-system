import { DataTypes } from "sequelize";
import sequelize from "../dbconfig/dbconfig.js";

const Order = sequelize.define("order", {
    quantity: {
        type: DataTypes.INTEGER
    },
    totalPrice: {
        type: DataTypes.INTEGER
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: "pending"
    },
    userId: {
        type: DataTypes.INTEGER
    },
    menuItemId: {
        type: DataTypes.INTEGER
    },

});

export default Order;