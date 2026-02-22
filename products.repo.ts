import { getDb } from "../db/database";

export type Product = {
  id: number;
  name: string;
  price_cents: number;
  created_at: string;
};

export async function listProducts(): Promise<Product[]> {
  const db = await getDb();
  return await db.getAllAsync<Product>("SELECT * FROM products ORDER BY id DESC");
}

export async function createProduct(name: string, priceCents: number) {
  const db = await getDb();
  await db.runAsync("INSERT INTO products (name, price_cents) VALUES (?, ?)", [
    name.trim(),
    priceCents,
  ]);
}

export async function deleteProduct(id: number) {
  const db = await getDb();
  await db.runAsync("DELETE FROM products WHERE id = ?", [id]);
}
