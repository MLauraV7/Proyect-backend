import passport from "passport";
import { generateToken } from "../config/jwt.config.js";

export const registerController = (req, res, next) => {
  // passport "register"
  passport.authenticate("register", (err, user, info) => {
    if (err) return next(err);
    if (!user)
      return res
        .status(400)
        .json({ message: info?.message || "Error al registrarse" });

    const { _id, first_name, last_name, email, age, role, cart } = user;
    res
      .status(201)
      .json({ id: _id, first_name, last_name, email, age, role, cart });
  })(req, res, next);
};

export const loginController = (req, res, next) => {
  passport.authenticate("login", (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(401).render("login", {
        error: info?.message || "Error de inicio de sesión",
      });
    }

    // Token JWT
    const token = generateToken(user);

    // Token guardado en cookie httpOnly
    res.cookie(process.env.COOKIE_NAME, token, {
      httpOnly: true,
      secure: false,
      maxAge: 1000 * 60 * 60,
    });

    res.redirect("/profile");
  })(req, res, next);
};

export const currentController = (req, res) => {
  if (!req.user) return res.status(401).json({ message: "No autenticado" });

  const { _id, first_name, last_name, email, age, role, cart } = req.user;
  res.json({
    user: { id: _id, first_name, last_name, email, age, role, cart },
  });
};