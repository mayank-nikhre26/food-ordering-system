import Restaurant from "./restaurant.model.js";
import MenuItem from "./menuitem.model.js";
import User from "./user.model.js";
import Order from "./order.model.js";
import OrderItem from "./orderitem.model.js";

Restaurant.hasMany(MenuItem);
MenuItem.belongsTo(Restaurant);

User.hasMany(Order);
Order.belongsTo(User);

Order.hasMany(OrderItem);
OrderItem.belongsTo(Order);

MenuItem.hasMany(OrderItem);
OrderItem.belongsTo(MenuItem);