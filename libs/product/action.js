import pool from "@/libs/db";

// Fungsi ambil semua produk (dengan search & pagination)
export async function getAllProducts(search = "", page = 1, limit = 3) {
  const offset = (page - 1) * limit;
  const searchTerm = `%${search}%`;
  try {
    const [products] = await pool.query(
      `SELECT * FROM products WHERE LOWER(name) LIKE LOWER(?) ORDER BY id ASC LIMIT ? OFFSET ?`,
      [searchTerm, limit, offset]
    );
    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

// Fungsi hitung total produk (untuk pagination)
export async function getProductCount(search = "") {
  const searchTerm = `%${search}%`;
  try {
    const [rows] = await pool.query(
      "SELECT COUNT(*) as count FROM products WHERE LOWER(name) LIKE LOWER(?)",
      [searchTerm]
    );
    return rows[0].count;
  } catch (error) {
    return 0;
  }
}

// Fungsi tambah produk
export async function createProduct(productData) {
  try {
    const { name, price, stock } = productData;
    const [result] = await pool.query(
      "INSERT INTO products (name, price, stock) VALUES (?, ?, ?)",
      [name, price, stock]
    );
    return result.insertId;
  } catch (error) {
    console.error("Error creating product:", error);
    throw new Error("Failed to create product");
  }
}

// Fungsi ambil produk by ID
export async function getProductById(id) {
  try {
    const [rows] = await pool.query("SELECT * FROM products WHERE id = ?", [id]);
    return rows[0] || null;
  } catch (error) {
    console.error("Error fetching product:", error);
    throw new Error("Failed to fetch product");
  }
}

// Fungsi update produk
export async function updateProduct(id, productData) {
  try {
    const { name, price, stock } = productData;
    const [result] = await pool.query(
      "UPDATE products SET name = ?, price = ?, stock = ? WHERE id = ?",
      [name, price, stock, id]
    );
    return result.affectedRows > 0;
  } catch (error) {
    console.error("Error updating product:", error);
    throw new Error("Failed to update product");
  }
}

// Fungsi hapus produk
export async function deleteProduct(id) {
  try {
    const [result] = await pool.query("DELETE FROM products WHERE id = ?", [id]);
    return result.affectedRows > 0;
  } catch (error) {
    console.error("Error deleting product:", error);
    throw new Error("Failed to delete product");
  }
}