import { Router } from "express";
import { createUser, login, logout } from "../controllers/auth.controller.js";
const router = Router();

// router.post("/upload",upload.single("image"), uploadPhoto);
// router.get("/photos", getPhotos);
router.post("/create/user", createUser);
router.post("/login/user", login);
export default router;
