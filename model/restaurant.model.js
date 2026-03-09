import { DataTypes } from "sequelize";
import sequelize from "../dbconfig/dbconfig.js";

const Restaurant = sequelize.define("restaurant", {
    name: {
        type: DataTypes.STRING
    },
    address: {
        type: DataTypes.STRING
    },
    contact: {
        type: DataTypes.STRING
    }
});

export default Restaurant;