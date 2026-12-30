import express from "express";
import {registerSchema,loginSchema} from "../validators/auth.validator.js"
import {validate} from "../middlewares/validate.middleware.js"
import { register, login, getMe,logOut } from "../controllers/auth.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register",validate(registerSchema),register)
router.post("/login",validate(loginSchema),login)
router.get("/me",protect,getMe);
router.post("/logout",logOut)

export default router;