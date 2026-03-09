import express from "express";
import { createOrder, getAllOrders, getOrderById, deleteOrder } from "../controller/order.controller.js";

const router = express.Router();

router.post("/add", createOrder);
router.get("/", getAllOrders);
router.get("/:id", getOrderById);
router.delete("/:id", deleteOrder);

export default router;