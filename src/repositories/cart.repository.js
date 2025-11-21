import cartDAO from "../dao/cart.dao.js";
import productRepo from "./product.repository.js";
import ticketRepo from "./ticket.repository.js";
import { generateTicketCode } from "../utils/ticket.utils.js";

class CartRepository {
  async purchaseCart(cartId, purchaserEmail) {
    const cart = await cartDAO.getCartWithProducts(cartId);
    if (!cart) throw new Error("Carrito no encontrado");

    let total = 0;
    const productsNotProcessed = [];
    const productsPurchased = [];

    for (const item of cart.products) {
      const prod = item.product;
      const qty = item.quantity;
      const productId = prod._id ? prod._id.toString() : String(prod);

      const updated = await productRepo.decrementStock(productId, qty);

      if (!updated) {
        productsNotProcessed.push({ product: productId, quantity: qty });
      } else {
        const price = updated.price ?? prod.price ?? 0;
        total += price * qty;
        productsPurchased.push({ product: productId, quantity: qty, price });
      }
    }

    // Crear ticket sólo si hubo compras
    let ticket = null;
    if (productsPurchased.length > 0) {
      ticket = await ticketRepo.createTicket({
        code: generateTicketCode(),
        amount: total,
        purchaser: purchaserEmail,
      });
    }

    const remainingProducts = productsNotProcessed.map((p) => ({
      product: p.product,
      quantity: p.quantity,
    }));

    await cartDAO.replaceProducts(cartId, remainingProducts);

    const notProcessedIds = productsNotProcessed.map((p) => p.product);

    return { ticket, unprocessed: notProcessedIds };
  }
}

export default new CartRepository();