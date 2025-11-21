import BaseDAO from "./base.dao.js";
import Cart from "../models/cart.model.js";

class CartDAO extends BaseDAO {
  getCartWithProducts(id) {
    return Cart.findById(id).populate("products.product");
  }

  replaceProducts(id, newProducts) {
    return Cart.findByIdAndUpdate(id, { products: newProducts }, { new: true });
  }
}

export default new CartDAO(Cart);