import express from "express";
import {
  getVehicles,
  getVehicle,
  addVehicle,
  editVehicle,
  removeVehicle,
  searchVehicleByNumber,
  getVehiclesByType
} from "../controllers/vehicleController.js";

const router = express.Router();

// GET all vehicles (with pagination and filters)
router.get("/", getVehicles);

// GET search vehicle by number
router.get("/search", searchVehicleByNumber);

// GET vehicles by type
router.get("/type/:type", getVehiclesByType);

// GET single vehicle by ID
router.get("/:id", getVehicle);

// POST create/register vehicle
router.post("/", addVehicle);

// PUT update vehicle
router.put("/:id", editVehicle);

// DELETE vehicle
router.delete("/:id", removeVehicle);

export default router;
