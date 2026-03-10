import express from "express";
import {
  createRestaurant,
  getRestaurants,
  getRestaurant
} from "./controllers/restaurantController.js";

import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createRestaurant);
router.get("/", getRestaurants);
router.get("/:id", getRestaurant);

export default router;