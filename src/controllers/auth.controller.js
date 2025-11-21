import passport from "passport";
import { generateToken } from "../config/jwt.config.js";
import { UserDTO } from "../dtos/user.dto.js";

export const registerController = (req, res, next) => {
  passport.authenticate("register", async (err, user, info) => {
    if (err) return next(err);

    if (!user) {
      return res.status(400).render("register", {
        error: info?.message || "Error al registrarse",
      });
    }

    if (req.headers["content-type"] === "application/json") {
      return res.status(201).json({
        message: "Usuario registrado",
        user: {
          id: user._id,
          email: user.email,
          role: user.role,
          cart: user.cart,
        },
      });
    }

    return res.redirect("/login");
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

  const dto = new UserDTO(req.user);
  res.json({ user: dto });
};