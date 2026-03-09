import Restaurant from "../model/restaurant.model.js";

export const createRestaurant = async(req, res) => {
    try {

        let { name, address, contact } = req.body;

        let restaurant = await Restaurant.create({
            name,
            address,
            contact
        });

        return res.status(201).json({
            message: "Restaurant created successfully",
            restaurant
        });

    } catch (err) {
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};

export const getAllRestaurant = async(req, res) => {
    try {

        let restaurantList = await Restaurant.findAll();

        return res.status(200).json({
            restaurants: restaurantList
        });

    } catch (err) {
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};

export const getRestaurantById = async(req, res) => {
    try {

        let { id } = req.params;

        let restaurant = await Restaurant.findByPk(id);

        if (!restaurant)
            return res.status(404).json({
                error: "Restaurant not found"
            });

        return res.status(200).json({
            restaurant
        });

    } catch (err) {
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};

export const deleteRestaurant = async(req, res) => {
    try {

        let { id } = req.params;

        let result = await Restaurant.destroy({
            where: { id }
        });

        return result ?
            res.status(200).json({ message: "Restaurant deleted" }) :
            res.status(404).json({ error: "Restaurant not found" });

    } catch (err) {
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};