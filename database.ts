import * as SQLite from "expo-sqlite";

let db: SQLite.SQLiteDatabase | null = null;
let initialized = false;

export async function getDb() {
  if (!db) {
    db = await SQLite.openDatabaseAsync("desafiotw.db");
  }
  return db;
}

export async function initDb() {
  if (initialized) return;

  const database = await getDb();

  await database.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS clients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price_cents INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  initialized = true;
}
