import userDAO from "../dao/user.dao.js";

class UserRepository {
  getAll() {
    return userDAO.getAll();
  }
  getById(id) {
    return userDAO.getById(id);
  }
  findByEmail(email) {
    return userDAO.findByEmail(email);
  }
}

export default new UserRepository();