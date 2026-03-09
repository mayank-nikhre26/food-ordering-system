import { DataTypes } from "sequelize";
import sequelize from "../dbconfig/dbconfig.js";

const OrderItem = sequelize.define("orderitem", {
    quantity: {
        type: DataTypes.INTEGER,
    }
});

export default OrderItem;