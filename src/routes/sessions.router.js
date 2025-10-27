import { Router } from "express";
import {
  registerController,
  loginController,
  currentController,
} from "../controllers/auth.controller.js";
import passport from "../config/passport.config.js";

const router = Router();

router.post("/register", registerController);
router.post("/login", loginController);

router.get(
  "/current",
  passport.authenticate("current", { session: false }),
  currentController
);

export default router;