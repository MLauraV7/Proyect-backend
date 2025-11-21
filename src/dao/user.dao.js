import BaseDAO from "./base.dao.js";
import User from "../models/user.model.js";

class UserDAO extends BaseDAO {
  constructor() {
    super(User);
  }
  findByEmail(email) {
    return this.model.findOne({ email });
  }
}

export default new UserDAO();