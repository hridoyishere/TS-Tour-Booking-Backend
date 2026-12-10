import { Router } from "express";
import upload from "../config/cloudinary.js";
import { createTour, getAllTours,getTourById } from "../admin.controller/tour.controller.js";

const router = Router();

// upload multiple images
router.post("/", upload.array("images", 5), createTour);
router.get("/", getAllTours);
router.get("/:id", getTourById);
export default router;
