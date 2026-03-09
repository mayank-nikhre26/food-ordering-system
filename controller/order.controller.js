import Order from "../model/order.model.js";


// Create Order
export const createOrder = async(req, res) => {
    try {

        let { userId, menuItemId, quantity, totalPrice } = req.body;

        let order = await Order.create({
            userId,
            menuItemId,
            quantity,
            totalPrice
        });

        return res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (err) {
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};



// Get All Orders
export const getAllOrders = async(req, res) => {
    try {

        let orders = await Order.findAll();

        return res.status(200).json({
            orders
        });

    } catch (err) {
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};



// Get Order By Id
export const getOrderById = async(req, res) => {
    try {

        let { id } = req.params;

        let order = await Order.findByPk(id);

        if (!order)
            return res.status(404).json({
                error: "Order not found"
            });

        return res.status(200).json({
            order
        });

    } catch (err) {
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};



// Delete Order
export const deleteOrder = async(req, res) => {
    try {

        let { id } = req.params;

        let result = await Order.destroy({
            where: { id }
        });

        return result ?
            res.status(200).json({ message: "Order deleted" }) :
            res.status(404).json({ error: "Order not found" });

    } catch (err) {
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};