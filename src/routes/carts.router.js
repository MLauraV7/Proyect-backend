import { Router } from "express";
import passport from "passport";
import { authorizeRoles } from "../middlewares/authorize.middleware.js";
import { ensureCartOwner } from "../middlewares/ensureCartOwner.middleware.js";
import {
  purchaseController,
  addProductToCart,
  createAndAdd,
  removeProductFromCart,
} from "../controllers/carts.controller.js";

const router = Router();

// POST para agregar productos
router.post(
  "/:cid/product/:pid",
  passport.authenticate("current", { session: false }),
  authorizeRoles("user"),
  ensureCartOwner,
  addProductToCart
);

// POST para crear y agregar productos
router.post(
  "/create-and-add",
  passport.authenticate("current", { session: false }),
  authorizeRoles("user"),
  createAndAdd
);

// POST purchase
router.post(
  "/:cid/purchase",
  passport.authenticate("current", { session: false }),
  authorizeRoles("user"),
  ensureCartOwner,
  purchaseController
);

// POST para eliminar productos del carrito
router.post(
  "/:cid/product/:pid/remove",
  passport.authenticate("current", { session: false }),
  authorizeRoles("user"),
  ensureCartOwner,
  removeProductFromCart
);

export default router;