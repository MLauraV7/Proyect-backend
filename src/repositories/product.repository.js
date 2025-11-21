import productDAO from "../dao/product.dao.js";

class ProductRepository {
  getAll(filter = {}) {
    return productDAO.getAll(filter);
  }

  getById(id) {
    return productDAO.getById(id);
  }

  create(data) {
    return productDAO.create(data);
  }

  update(id, data) {
    return productDAO.update(id, data);
  }

  delete(id) {
    return productDAO.delete(id);
  }

  decrementStock(productId, qty) {
    return productDAO.decrementStock(productId, qty);
  }
}

export default new ProductRepository();