import express from "express";
const router = express.Router();
import { protect } from "../middlewares/auth.middleware.js";
import { updateProfileSchema } from "../validators/user.validator.js";
import { updateProfile, searchUsers } from "../controllers/user.controller.js";
import { validate } from "../middlewares/validate.middleware.js";

router.patch("/profile", protect, validate(updateProfileSchema), updateProfile);
router.get("/search",protect,searchUsers);

export default router;
