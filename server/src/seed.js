import mongoose from "mongoose";
import dotenv from "dotenv";
import Item from "./models/Item.js";

dotenv.config();

const items = [
  { name: "Nike Shoes", price: 120, category: "Shoes" },
  { name: "Adidas Shoes", price: 90, category: "Shoes" },
  { name: "iPhone 15", price: 1200, category: "Electronics" },
  { name: "Samsung Galaxy", price: 950, category: "Electronics" },
  { name: "T-shirt", price: 25, category: "Clothing" },
  { name: "Jeans", price: 50, category: "Clothing" }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Item.deleteMany(); // clear old items
    await Item.insertMany(items);
    console.log("✅ Database seeded with sample items!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
