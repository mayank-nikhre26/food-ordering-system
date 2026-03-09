import { DataTypes } from "sequelize";
import sequelize from "../dbconfig/dbconfig.js";

const MenuItem = sequelize.define("menuitem", {
    name: {
        type: DataTypes.STRING,
    },
    price: {
        type: DataTypes.INTEGER,
    },
    restaurantId: {
        type: DataTypes.INTEGER
    }
});

export default MenuItem;