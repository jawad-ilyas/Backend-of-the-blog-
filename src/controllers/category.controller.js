import { Category } from "../models/Category.js";
import { Blog } from "../models/Blog.js";
import slugify from "slugify";

// ----------------------------
// 1️⃣ Create Category (Admin only)
// POST /categories
// ----------------------------
export const createCategory = async (req, res) => {
  try {
    // Admin check
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can create categories" });
    }

    const { name, description } = req.body;

    if (!name || name.trim() === "") {
      return res.status(400).json({ message: "Category name is required" });
    }

    // Check for duplicate
    const existing = await Category.findOne({ name: name.trim() });
    if (existing) {
      return res.status(400).json({ message: "Category with this name already exists" });
    }

    // Create category
    const category = await Category.create({
      name: name.trim(),
      slug: slugify(name, { lower: true, strict: true }),
      description: description || "",
    });

    res.status(201).json({ message: "Category created", category });
  } catch (error) {
    res.status(500).json({ message: "Error creating category", error: error.message });
  }
};

// ----------------------------
// 2️⃣ Get All Categories (Public)
// GET /categories
// ----------------------------
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.status(200).json({ categories });
  } catch (error) {
    res.status(500).json({ message: "Error fetching categories", error: error.message });
  }
};

// ----------------------------
// 3️⃣ Get Category by ID (Public)
// GET /categories/:id
// ----------------------------
export const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.status(200).json({ category });
  } catch (error) {
    res.status(500).json({ message: "Error fetching category", error: error.message });
  }
};

// ----------------------------
// 4️⃣ Update Category (Admin only)
// PUT /categories/:id
// ----------------------------
export const updateCategory = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can update categories" });
    }

    const { id } = req.params;
    const { name, description } = req.body;

    const category = await Category.findById(id);
    if (!category) return res.status(404).json({ message: "Category not found" });

    if (name) {
      // Check for duplicate
      const existing = await Category.findOne({ name: name.trim(), _id: { $ne: id } });
      if (existing) {
        return res.status(400).json({ message: "Category with this name already exists" });
      }
      category.name = name.trim();
      category.slug = slugify(name, { lower: true, strict: true });
    }

    if (description !== undefined) category.description = description;

    await category.save();

    res.status(200).json({ message: "Category updated", category });
  } catch (error) {
    res.status(500).json({ message: "Error updating category", error: error.message });
  }
};

// ----------------------------
// 5️⃣ Delete Category (Admin only)
// DELETE /categories/:id
// ----------------------------
export const deleteCategory = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can delete categories" });
    }

    const { id } = req.params;

    const category = await Category.findById(id);
    if (!category) return res.status(404).json({ message: "Category not found" });

    // Optional: remove references from blogs
    await Blog.updateMany(
      { categories: id },
      { $pull: { categories: id } }
    );

    await category.deleteOne();

    res.status(200).json({ message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting category", error: error.message });
  }
};
