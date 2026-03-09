import express from "express";
import sequelize from "./dbconfig/dbconfig.js";
import "./model/association.js";

import userRoutes from "./routes/user.route.js";
import restaurantRoutes from "./routes/restaurant.route.js";
import menuItemRoutes from "./routes/menuitem.route.js";
import orderRoutes from "./routes/order.route.js";

const app = express();
app.use(express.json());

app.use("/user", userRoutes);
app.use("/restaurant", restaurantRoutes);
app.use("/menuitem", menuItemRoutes);
app.use("/order", orderRoutes);

sequelize.sync({ force: true }).then(() => {
    console.log("Database connected...");
}).catch(err => {
    console.log(err)
})

app.listen(3000, () => {
    console.log("Server running on port 3000");
});