import express from "express";
import { getVehicles, createVehicle, updateVehicle, deleteVehicle } from "../controllers/vehicle.controller.js";
import { protect, isAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();
router.post("/", protect, isAdmin, createVehicle);
router.put("/:id", protect, isAdmin, updateVehicle);
router.delete("/:id", protect, isAdmin, deleteVehicle);
router.get("/", getVehicles);

export default router;