export default class BaseDAO {
  constructor(model) {
    this.model = model;
  }

  getAll(filter = {}) {
    return this.model.find(filter);
  }

  getById(id) {
    return this.model.findById(id);
  }

  create(data) {
    return this.model.create(data);
  }

  update(id, data) {
    return this.model.findByIdAndUpdate(id, data, { new: true });
  }

  delete(id) {
    return this.model.findByIdAndDelete(id);
  }
}