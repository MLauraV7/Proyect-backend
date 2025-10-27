import { Router } from "express";
import passport from "passport";

const router = Router();

router.get("/", (req, res) => {
  res.render("home", { title: "Inicio" });
});

router.get("/register", (req, res) => {
  res.render("register", { title: "Registro" });
});

router.get("/login", (req, res) => {
  res.render("login", { title: "Iniciar sesión" });
});

// Ruta protegida
router.get(
  "/profile",
  passport.authenticate("current", { session: false }),
  (req, res) => {
    const user = req.user;
    res.render("profile", { title: "Perfil", user });
  }
);

export default router;