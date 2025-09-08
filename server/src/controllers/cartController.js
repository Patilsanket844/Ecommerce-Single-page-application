import Cart from "../models/Cart.js";

export const addToCart = async (req, res) => {
  const { itemId, quantity } = req.body;
  let cart = await Cart.findOne({ userId: req.user.id });

  if (!cart) {
    cart = new Cart({ userId: req.user.id, items: [] });
  }

  const existingItem = cart.items.find(i => i.itemId.toString() === itemId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.items.push({ itemId, quantity });
  }

  await cart.save();
  res.json(cart);
};

export const getCart = async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user.id }).populate("items.itemId");
  res.json(cart || { items: [] });
};

export const removeFromCart = async (req, res) => {
  const { id } = req.params;
  const cart = await Cart.findOne({ userId: req.user.id });

  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = cart.items.filter(i => i.itemId.toString() !== id);
  await cart.save();
  res.json(cart);
};
