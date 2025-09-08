import Item from "../models/Item.js";

export const createItem = async (req, res) => {
  const item = await Item.create(req.body);
  res.json(item);
};

export const getItems = async (req, res) => {
  const { category, minPrice, maxPrice } = req.query;
  let filter = {};
  if (category) filter.category = category;
  if (minPrice || maxPrice) filter.price = {};
  if (minPrice) filter.price.$gte = Number(minPrice);
  if (maxPrice) filter.price.$lte = Number(maxPrice);

  const items = await Item.find(filter);
  res.json(items);
};
