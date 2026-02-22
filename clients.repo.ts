import { getDb } from "../db/database";

export type Client = {
  id: number;
  name: string;
  email?: string | null;
  phone?: string | null;
  created_at: string;
};

export async function listClients(): Promise<Client[]> {
  const db = await getDb();
  return await db.getAllAsync<Client>("SELECT * FROM clients ORDER BY id DESC");
}

export async function createClient(name: string, email?: string, phone?: string) {
  const db = await getDb();
  await db.runAsync("INSERT INTO clients (name, email, phone) VALUES (?, ?, ?)", [
    name.trim(),
    email?.trim() || null,
    phone?.trim() || null,
  ]);
}

export async function deleteClient(id: number) {
  const db = await getDb();
  await db.runAsync("DELETE FROM clients WHERE id = ?", [id]);
}
