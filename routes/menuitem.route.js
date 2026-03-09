import express from "express";
import { addMenuItem, getAllMenuItems, getMenuItemById, deleteMenuItem } from "../controller/menuitem.controller.js";

const router = express.Router();

router.post("/add", addMenuItem);
router.get("/", getAllMenuItems);
router.get("/:id", getMenuItemById);
router.delete("/:id", deleteMenuItem);

export default router;