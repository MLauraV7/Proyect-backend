import { Router } from "express";
import { getAllUsers } from "../controllers/users.controller.js";
import passport from "../config/passport.config.js";

const router = Router();

router.get(
  "/",
  passport.authenticate("current", { session: false }),
  getAllUsers
);

export default router;