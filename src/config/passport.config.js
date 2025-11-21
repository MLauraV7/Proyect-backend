import passport from "passport";
import local from "passport-local";
import { Strategy as JwtStrategy } from "passport-jwt";
import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import Cart from "../models/cart.model.js";
import { cookieExtractor } from "../utils/cookieExtractor.js";
import dotenv from "dotenv";

dotenv.config();

const LocalStrategy = local.Strategy;

const JWT_OPTIONS = {
  jwtFromRequest: cookieExtractor,
  secretOrKey: process.env.JWT_SECRET,
};

// Registro
passport.use(
  "register",
  new LocalStrategy(
    { passReqToCallback: true, usernameField: "email" },
    async (req, email, password, done) => {
      try {
        const { first_name, last_name, age } = req.body;

        const exists = await User.findOne({ email });
        
        if (exists)
          return done(null, false, { message: "El usuario ya existe" });

        const hashed = await bcrypt.hash(password, 10);

        // Crear carrito vacío y asociarlo al nuevo usuario
        const newCart = await Cart.create({ products: [] });

        const newUser = await User.create({
          first_name,
          last_name,
          email,
          age,
          password: hashed,
          cart: newCart._id,
        });

        return done(null, newUser);
      } catch (err) {
        return done(err);
      }
    }
  )
);

//Login
passport.use(
  "login",
  new LocalStrategy(
    { usernameField: "email" },
    async (email, password, done) => {
      try {
        const user = await User.findOne({ email });

        if (!user)
          return done(null, false, { message: "Usuario no encontrado" });

        const valid = await bcrypt.compare(password, user.password);

        if (!valid)
          return done(null, false, { message: "Contraseña incorrecta" });

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);

// current con JWT
passport.use(
  "current",
  new JwtStrategy(JWT_OPTIONS, async (payload, done) => {
    try {
      const user = await User.findById(payload.id).lean();
      if (!user) return done(null, false, { message: "Usuario no válido" });

      return done(null, user);
    } catch (err) {
      return done(err, false);
    }
  })
);

export default passport;