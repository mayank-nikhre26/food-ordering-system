import { DataTypes } from "sequelize";
import sequelize from "../dbconfig/dbconfig.js";

const User = sequelize.define("user", {
    name: {
        type: DataTypes.STRING
    },
    email: {
        type: DataTypes.STRING
    },
    password: {
        type: DataTypes.STRING
    }
});

export default User;