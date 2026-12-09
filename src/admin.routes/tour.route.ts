import { Router } from "express";

import {
  createTour,
  getAllTours,
  getTourBySlug,
  updateTour,
  deleteTour,
} from "../admin.controller/tour.controller.js";

const router = Router();

router.post("/", createTour);
router.get("/", getAllTours);
router.get("/slug/:slug", getTourBySlug);
router.put("/:id", updateTour);
router.delete("/:id", deleteTour);

export default router;
