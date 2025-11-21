import { Router } from "express";
import passport from "passport";
import productRepo from "../repositories/product.repository.js";
import cartDAO from "../dao/cart.dao.js";
import { cookieExtractor } from "../utils/cookieExtractor.js";
import { verifyToken } from "../config/jwt.config.js";
import User from "../models/user.model.js";

const router = Router();

const plain = (doc) =>
  doc && typeof doc.toObject === "function" ? doc.toObject() : doc;

// Middleware para extraer usuario desde cookie JWT
router.use(async (req, res, next) => {
  try {
    const token = cookieExtractor(req);
    if (token) {
      const payload = verifyToken(token);

      // buscar usuario en DB
      const user = await User.findById(payload.id).lean();

      if (user) {
        req.user = user;
        res.locals.user = plain(user);
      } else {
        req.user = null;
        res.locals.user = null;
      }
    } else {
      req.user = null;
      res.locals.user = null;
    }
  } catch (err) {
    req.user = null;
    res.locals.user = null;
  }
  next();
});

router.get("/", (req, res) => {
  res.render("home", { title: "Inicio", user: res.locals.user });
});

router.get("/register", (req, res) => {
  res.render("register", { title: "Registro", user: res.locals.user });
});

router.get("/login", (req, res) => {
  res.render("login", { title: "Iniciar sesión", user: res.locals.user });
});

// Vista de la lista de productos
router.get("/products", async (req, res) => {
  try {
    let products = await productRepo.getAll();
    products = products.map((p) => plain(p));

    const currentCartId = res.locals.user?.cart || null;
    res.render("products", {
      title: "Productos",
      products,
      currentCartId,
      user: res.locals.user,
    });
  } catch (err) {
    console.error("Error en /products:", err);
    res.status(500).send("Error cargando productos");
  }
});

// detalle del producto
router.get("/products/:pid", async (req, res) => {
  try {
    let product = await productRepo.getById(req.params.pid);
    if (!product) return res.status(404).send("Producto no encontrado");

    product = plain(product);
    const currentCartId = res.locals.user?.cart || null;
    res.render("product", {
      title: product.title,
      product,
      currentCartId,
      user: res.locals.user,
    });
  } catch (err) {
    console.error("Error en /products/:pid:", err);
    res.status(500).send("Error cargando producto");
  }
});

// Formulario para agregar producto
router.get(
  "/products/add",
  passport.authenticate("current", { session: false }),
  (req, res) => {
    if (req.user.role !== "admin") return res.status(403).send("No autorizado");
    res.render("addProduct", {
      title: "Agregar producto",
      user: res.locals.user,
    });
  }
);

// Ver el carrito
router.get(
  "/cart/:cid",
  passport.authenticate("current", { session: false }),
  async (req, res) => {
    try {
      const cartDoc = await cartDAO
        .getById(req.params.cid)
        .populate("products.product");

      if (!cartDoc) return res.status(404).send("Carrito no encontrado");

      const cart = plain(cartDoc);

      //calcular subtotal y total
      let cartTotal = 0;

      cart.products = cart.products.map((item) => {
        const price = Number(item.product?.price) || 0;
        const qty = Number(item.quantity) || 0;

        const subtotal = price * qty;
        cartTotal += subtotal;

        return {
          ...item,
          subtotal,
        };
      });

      return res.render("cart", {
        title: "Mi carrito",
        cart,
        cartTotal,
        user: res.locals.user,
      });
    } catch (err) {
      console.error("Error cargando carrito:", err);
      res.status(500).send("Error cargando carrito");
    }
  }
);

// Perfil dle usuario
router.get(
  "/profile",
  passport.authenticate("current", { session: false }),
  (req, res) => {
    if (!req.user) return res.redirect("/login");

    const userData =
      typeof req.user.toObject === "function" ? req.user.toObject() : req.user;

    res.render("profile", {
      title: "Mi perfil",
      user: userData,
    });
  }
);

export default router;