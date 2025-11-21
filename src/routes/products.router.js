import { Router } from "express";
import passport from "../config/passport.config.js";
import { authorizeRoles } from "../middlewares/authorize.middleware.js";
import {
  createProduct,
  listProducts,
} from "../controllers/products.controller.js";

const router = Router();

router.get(
  "/",
  passport.authenticate("current", { session: false }),
  async (req, res) => {
    const products = await listProducts();

    res.render("products", {
      products,
      currentCartId: req.user.cart,
    });
  }
);

// Solo el admin puede crear/editar o eliminar productos
router.post(
  "/",
  passport.authenticate("current", { session: false }),
  authorizeRoles("admin"),
  createProduct
);

export default router;