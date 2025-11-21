import BaseDAO from "./base.dao.js";
import Product from "../models/product.model.js";

class ProductDAO extends BaseDAO {
  decrementStock(productId, qty) {
    return Product.findOneAndUpdate(
      { _id: productId, stock: { $gte: qty } },
      { $inc: { stock: -qty } },
      { new: true }
    );
  }
}

export default new ProductDAO(Product);