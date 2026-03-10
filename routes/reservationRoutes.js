import express from "express";
import {
  createReservation,
  getReservations
} from "./controllers/reservationController.js";

import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createReservation);
router.get("/", authMiddleware, getReservations);

export default router;