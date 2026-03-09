import express from "express";
import { createRestaurant, getAllRestaurant, getRestaurantById, deleteRestaurant } from "../controller/restaurant.controller.js";

const router = express.Router();

router.post("/add", createRestaurant);
router.get("/", getAllRestaurant);
router.get("/:id", getRestaurantById);
router.delete("/:id", deleteRestaurant);

export default router;