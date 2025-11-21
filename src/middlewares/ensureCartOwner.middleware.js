export const ensureCartOwner = (req, res, next) => {
  const { cid } = req.params;
  if (!req.user) return res.status(401).json({ error: "No autenticado" });
  const userCartId = String(req.user.cart || "");
  if (userCartId !== String(cid)) {
    return res
      .status(403)
      .json({ error: "No autorizado para modificar este carrito" });
  }
  next();
};