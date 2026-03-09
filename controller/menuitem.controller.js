import MenuItem from "../model/menuitem.model.js";


// Add Menu Item
export const addMenuItem = async(req, res) => {
    try {

        let { name, price, restaurantId } = req.body;

        let menuItem = await MenuItem.create({
            name,
            price,
            restaurantId
        });

        return res.status(201).json({
            message: "Menu Item added",
            menuItem
        });

    } catch (err) {
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};



// Get All Menu Items
export const getAllMenuItems = async(req, res) => {
    try {

        let items = await MenuItem.findAll();

        return res.status(200).json({
            menuItems: items
        });

    } catch (err) {
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};



// Get Menu Item By Id
export const getMenuItemById = async(req, res) => {
    try {

        let { id } = req.params;

        let item = await MenuItem.findByPk(id);

        if (!item)
            return res.status(404).json({
                error: "Menu item not found"
            });

        return res.status(200).json({
            menuItem: item
        });

    } catch (err) {
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};



// Delete Menu Item
export const deleteMenuItem = async(req, res) => {
    try {

        let { id } = req.params;

        let result = await MenuItem.destroy({
            where: { id }
        });

        return result ?
            res.status(200).json({ message: "Menu item deleted" }) :
            res.status(404).json({ error: "Menu item not found" });

    } catch (err) {
        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};