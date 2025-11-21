import productRepo from "../repositories/product.repository.js";

export const createProduct = async (req, res) => {
  try {
    const data = req.body;
    const created = await productRepo.create(data);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const listProducts = async (req, res) => {
  try {
    const products = await productRepo.getAll();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const updateProduct = async (pid, data) => {
  return await productRepo.update(pid, data);
};

export const deleteProduct = async (req, res) => {
  try {
    await productRepo.delete(req.params.pid);
    res.json({ status: "deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};