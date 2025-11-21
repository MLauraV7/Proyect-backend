import cartDAO from "../dao/cart.dao.js";
import cartRepo from "../repositories/cart.repository.js";

// Compra
export const purchaseController = async (req, res) => {
  try {
    const { cid } = req.params;
    const purchaser = req.user.email;

    const result = await cartRepo.purchaseCart(cid, purchaser);

    res.json({
      status: result.ticket
        ? result.unprocessed.length
          ? "partial"
          : "success"
        : "failed",
      ticket: result.ticket,
      unprocessed: result.unprocessed,
    });
  } catch (err) {
    console.error("purchaseController:", err);
    res.status(500).json({ error: err.message });
  }
};

// Añadir producto al carrito
export const addProductToCart = async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const quantity = parseInt(req.body.quantity, 10) || 1;

    const cart = await cartDAO.getById(cid);
    if (!cart) return res.status(404).json({ error: "Carrito no encontrado" });

    const idx = cart.products.findIndex(
      (p) => String(p.product) === String(pid)
    );
    if (idx >= 0) {
      cart.products[idx].quantity =
        (cart.products[idx].quantity || 0) + quantity;
    } else {
      cart.products.push({ product: pid, quantity });
    }

    await cart.save();

    if (req.get("Accept") && req.get("Accept").includes("text/html")) {
      return res.redirect("/products");
    }

    res.json({ status: "success", cart });
  } catch (err) {
    console.error("addProductToCart:", err);
    res.status(500).json({ error: err.message });
  }
};

// Crear carrito y agregar
export const createAndAdd = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    // crear carrito nuevo vacío
    const newCart = await cartDAO.create({ products: [] });

    // agregar el producto redirigiendo a la ruta add
    return res.redirect(`/api/carts/${newCart._id}/product/${productId}`);
  } catch (err) {
    console.error("createAndAdd:", err);
    res.status(500).send("Error creando carrito");
  }
};
// Función para eliminar producto del carrito
export const removeProductFromCart = async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const cart = await cartDAO.getById(cid);
    if (!cart) return res.status(404).json({ error: "Carrito no encontrado" });

    cart.products = cart.products.filter(
      (p) => String(p.product) !== String(pid)
    );
    await cart.save();

    if (req.get("Accept") && req.get("Accept").includes("text/html")) {
      return res.redirect(`/cart/${cid}`);
    }

    res.json({ status: "success", cart });
  } catch (err) {
    console.error("removeProductFromCart:", err);
    res.status(500).json({ error: err.message });
  }
};