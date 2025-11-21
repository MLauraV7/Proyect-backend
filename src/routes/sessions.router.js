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

router.post("/logout", (req, res) => {
  res.clearCookie(process.env.COOKIE_NAME, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });

  return res.redirect("/login");
});

export default router;